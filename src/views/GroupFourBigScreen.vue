<template>
  <div class="group-four-bigscreen-wrapper">
    <BigScreen @close="handleClose">
      <div class="contentbox">
        <div class="content">
          <div class="match-container">
            <div class="matchbox" v-for="(item, index) in data" :key="index">
              <div class="timebox">{{ item.jump_time }}</div>

              <div class="substancebox">
                <div class="cla">{{ item.cal }}</div>

                <div class="statusbox">
                  <div class="signbox">{{ index + 1 }}</div>
                  <!-- <div class="tipsbox1" v-if="item.status == 1"></div>
                  <div class="tipsbox2" v-else></div>-->
                </div>
                <div class="viewbox">
                  <div class="rankingbox">
                    <div :class="item.rankingClass">
                      <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
                    </div>
                  </div>
                  <div
                    class="numbox"
                    :style="getAdaptiveNumberBoxStyle(item.jump_times)"
                  >{{ item.jump_times }}</div>
                  <div class="namebox">
                    <div
                      class="playerbox"
                      v-for="(member, playerIndex) in item.members"
                      :key="playerIndex"
                      :class="playerIndex % 2 == 0 ? 'singleplayer' : ''"
                    >
                      <div class="player">
                        <div>{{ member.name }}</div>
                        <p>{{ member.jump_times }}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="bottombox">
                  <div class="group-name">{{ item.name }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BigScreen>
  </div>
</template>

<script>
import BigScreen from "../components/BigScreen.vue";
import websocket from "../utils/websocket";

export default {
  name: "GroupFourBigScreen",
  components: {
    BigScreen,
  },
  data() {
    return {
      data: [
        { jump_time: "", jump_times: "" },
        { jump_time: "", jump_times: "" },
        { jump_time: "", jump_times: "" },
        { jump_time: "", jump_times: "" },
      ],
      handleWebSocketMessage: null,
    };
  },
  mounted() {
    // 初始化WebSocket连接
    this.initWebSocket();

    // 从父窗口接收数据 (浏览器环境)
    window.addEventListener("message", event => {
      const receivedData = event.data;
      if (receivedData.type === "UPDATE_GROUP_FOUR_DATA") {
        const newData = receivedData.data;
        // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
        if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
          // 如果是嵌套对象，则使用newData.data
          this.data = Array.isArray(newData) ? newData : newData.data;
        }
      }
    });

    // 从Electron主进程接收数据 (Electron环境)
    if (window.electronAPI && window.electronAPI.receive) {
      window.electronAPI.receive("data-from-main", data => {
        if (data.type === "UPDATE_GROUP_FOUR_DATA") {
          const newData = data.data;
          // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
          if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
            // 如果是嵌套对象，则使用newData.data
            this.data = Array.isArray(newData) ? newData : newData.data;
          }
        }
      });
    }

    // 请求初始数据
    if (window.opener) {
      window.opener.postMessage({ type: "REQUEST_GROUP_FOUR_DATA" }, "*");
    }

    // 添加键盘事件监听
    window.addEventListener("keydown", this.handleKeyDown);

    // 监听全局键盘事件
    if (window.ipcRenderer) {
      window.ipcRenderer.on("global-keydown", this.handleGlobalKeyDown);
    }
  },
  beforeDestroy() {
    // 移除WebSocket消息监听
    if (this.handleWebSocketMessage) {
      window.removeEventListener("onmessageWS", this.handleWebSocketMessage);
    }

    // 关闭WebSocket连接
    if (websocket) {
      websocket.close();
    }

    // 移除键盘事件监听
    window.removeEventListener("keydown", this.handleKeyDown);

    // 移除全局键盘事件监听
    if (window.ipcRenderer) {
      window.ipcRenderer.removeListener("global-keydown", this.handleGlobalKeyDown);
    }
  },
  methods: {
    handleClose() {
      window.close();
    },

    // 尝试自动进入全屏模式
    attemptAutoFullscreen() {
      // 延迟执行以确保页面完全加载
      setTimeout(() => {
        this.enterFullscreen();
      }, 500);
    },

    // 进入全屏模式
    enterFullscreen() {
      const element = document.documentElement;

      try {
        // 尝试标准全屏API
        if (element.requestFullscreen) {
          element.requestFullscreen().catch(err => {
            console.warn("标准全屏API失败:", err);
          });
        }
        // Firefox
        else if (element.mozRequestFullScreen) {
          element.mozRequestFullScreen().catch(err => {
            console.warn("Firefox全屏API失败:", err);
          });
        }
        // Chrome, Safari and Opera
        else if (element.webkitRequestFullscreen) {
          element.webkitRequestFullscreen().catch(err => {
            console.warn("Webkit全屏API失败:", err);
          });
        }
        // IE/Edge
        else if (element.msRequestFullscreen) {
          element.msRequestFullscreen().catch(err => {
            console.warn("IE/Edge全屏API失败:", err);
          });
        } else {
          console.warn("浏览器不支持全屏API");
        }
      } catch (error) {
        console.warn("自动全屏失败:", error);
      }
    },

    // 初始化WebSocket连接
    initWebSocket() {
      try {
        // 检查WebSocket状态，如果未连接则初始化
        const status = websocket.getStatus();
        if (status !== 1 && status !== 0) {
          websocket.initWebSocket();
        }

        // 添加WebSocket消息监听
        this.handleWebSocketMessage = event => {
          // TeamHeader组件会自己处理它需要的消息
          console.log("BigScreen收到WebSocket消息:", event.detail.data);
        };

        window.addEventListener("onmessageWS", this.handleWebSocketMessage);
      } catch (e) {
        console.error("初始化WebSocket连接时出错:", e);
      }
    },

    // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 154; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 120; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 70; // 小屏幕
      } else {
        baseFontSize = 60; // 超小屏幕
      }

      // 根据数字长度调整字体大小
      const numberStr = String(jumpTimes).replace(/\D/g, "");
      let adjustedFontSize = baseFontSize;

      if (numberStr.length >= 4) {
        adjustedFontSize = baseFontSize * 0.8; // 4位以上数字缩小60%
      } else if (numberStr.length >= 3) {
        adjustedFontSize = baseFontSize * 1; // 3位数字缩小40%
      }

      // 确保字体大小不会太小
      adjustedFontSize = Math.max(adjustedFontSize, 20);

      return {
        fontSize: `${adjustedFontSize}px`,
      };
    },

    // 处理本地键盘事件
    handleKeyDown(event) {
      // F11 切换全屏
      if (event.key === "F11") {
        event.preventDefault();
        this.toggleFullscreen();
      }
      // ESC 退出全屏
      else if (event.key === "Escape") {
        this.exitFullscreen();
      }
    },

    // 处理全局键盘事件
    handleGlobalKeyDown(event, keyData) {
      // F11 切换全屏
      if (keyData.key === "F11") {
        this.toggleFullscreen();
      }
      // ESC 退出全屏
      else if (keyData.key === "Escape") {
        this.exitFullscreen();
      }
    },

    // 切换全屏模式
    toggleFullscreen() {
      const element = document.documentElement;
      if (document.fullscreenElement) {
        this.exitFullscreen();
      } else {
        this.enterFullscreen();
      }
    },

    // 进入全屏模式
    enterFullscreen() {
      const element = document.documentElement;

      try {
        if (element.requestFullscreen) {
          element.requestFullscreen();
        } else if (element.mozRequestFullScreen) {
          element.mozRequestFullScreen();
        } else if (element.webkitRequestFullscreen) {
          element.webkitRequestFullscreen();
        } else if (element.msRequestFullscreen) {
          element.msRequestFullscreen();
        } else {
          console.warn("浏览器不支持全屏API");
        }
      } catch (error) {
        console.warn("进入全屏失败:", error);
      }
    },

    // 退出全屏模式
    exitFullscreen() {
      try {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
          document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
      } catch (error) {
        console.warn("退出全屏失败:", error);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "../style/common.scss";

.contentbox {
  width: 86%;
  height: 740px;
  margin: 0 auto;
  box-sizing: border-box;
  margin: 80px auto 40px;
}

.content {
  width: 100%;
  height: 100%;
}

.match-container {
  display: flex;
  justify-content: space-between;
  height: 100%;
}

.matchbox {
  width: 350px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

@font-face {
  font-family: "Digital-7";
  src: url("../../public/fonts/digital-7.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
}

.timebox {
  width: 100%;
  height: 80px;
  line-height: 80px;
  text-align: center;
  font-family: "Digital-7", monospace;
  letter-spacing: 5px;
  font-size: 44px;
  font-weight: bold;
  color: #fff;
  background: url("../assets/timeIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.substancebox {
  height: calc(100% - 80px);
  flex: 1;
  background: url("../assets/four-icon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding-top: 50px;
  box-sizing: border-box;
  position: relative;
}

.cla {
  width: 100%;
  text-align: center;
  position: absolute;
  top: 10px;
  font-size: 32px;
  font-weight: bold;
  color: #cbb4e7;
}

.statusbox {
  width: 50px;
  position: absolute;
  left: 20px;
}

.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border-radius: 50%;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 800;
  font-size: 24px;
  margin: 0 auto;
}

.tipsbox1 {
  width: 20px;
  height: 20px;
  background-color: rgb(119, 0, 255);
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.tipsbox2 {
  width: 20px;
  height: 20px;
  background-color: #999;
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.viewbox {
  width: 100%;
  height: 88%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.rankingbox {
  position: absolute;
  /* right: 10px; */
  top: -5%;
  right: 0;
  width: 160px;
  height: 150px;
  line-height: 80px;
  text-align: center;
  // background-color: aqua;
  border-radius: 50%;
  z-index: 99;
}
.rankingtext {
  font-size: 78px;
  transform: translateY(20px);
}
.numbox {
  flex: 1;
  height: 40%;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);
  margin-top: 20px;
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  font-weight: bold;
}

.namebox {
  width: 86%;
  height: 55%;
  margin: 0 auto;
  padding-bottom: 10px;
  border-bottom: 4px solid rgb(209, 204, 226);
}

.playerbox {
  width: 100%;
  margin-top: 6px;
}

.singleplayer {
  background-color: rgb(68, 44, 130);
}

.player {
  width: 100%;
  height: 45px;
  line-height: 45px;
  color: white;
  display: flex;
  justify-content: space-between;
  padding: 0 8px;
  box-sizing: border-box;
}

.player div {
  font-size: 20px;
  font-weight: 600;
}

.player p {
  font-size: 20px;
  font-weight: 600;
  color: #ffc402;
}

.bottombox {
  height: 8%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.group-name {
  color: #19e6ff;
  font-size: 22px;
  font-weight: 500;
  white-space: nowrap;
  display: inline-block;
  max-width: 80%;
  letter-spacing: 2px;
  font-family: "Microsoft YaHei", "Arial", sans-serif;
}
</style>