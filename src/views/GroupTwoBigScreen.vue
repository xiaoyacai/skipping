<template>
  <BigScreen @close="handleClose">
    <div class="contentbox">
      <div class="content">
        <div class="timebox">
          <div class="time">{{ data && data.length > 0 ? data[0].jump_time : '' }}</div>
        </div>
        <div class="matchbox1">
          <div class="markbox" v-if="data && data.length > 0 && data[0].ranking === 1"></div>
          <div class="right1">
            <div class="topbox1">
              <div>
                <div class="signbox">1</div>
              </div>
              <div class="numbox_container">
                <div
                  class="numbox"
                  :style="getAdaptiveNumberBoxStyle(data && data.length > 0 ? data[0].jump_times : 0)"
                >{{ data && data.length > 0 ? data[0].jump_times : '' }}</div>
              </div>
            </div>
            <div class="groupbox">
              <div
                class="box"
                v-for="(item, index) in data && data.length > 0 ? data[0].members : []"
                :key="index"
                :class="
                  index == 0 || index == 1 || index == 4 || index == 5
                    ? 'singleplayer1'
                    : ''
                "
              >
                <div class="group">
                  <div>{{ data && data.length > 0 ? item.name : '' }}</div>
                  <p>{{ data && data.length > 0 ? item.jump_times : '' }}</p>
                </div>
              </div>
            </div>
            <div class="bottombox">
              <div>{{ data && data.length > 0 ?data[0].name:""}}</div>
            </div>
          </div>
        </div>
        <div class="vsbox">
          <div class="tipbox"></div>
        </div>
        <div class="matchbox2">
          <div class="markbox2" v-if="data && data.length > 1 && data[1].ranking === 1"></div>
          <div class="right2">
            <div class="topbox2">
              <div class="numbox_container">
                <div
                  class="numbox"
                  :style="getAdaptiveNumberBoxStyle(data && data.length > 1 ? data[1].jump_times : 0)"
                >{{ data && data.length > 1 ? data[1].jump_times : '' }}</div>
              </div>
              <div>
                <div class="signbox">2</div>
              </div>
            </div>
            <div class="groupbox">
              <div
                class="box"
                v-for="(item, index) in data && data.length > 1 ? data[1].members : []"
                :key="index"
                :class="
                  index == 0 || index == 1 || index == 4 || index == 5
                    ? 'singleplayer'
                    : ''
                "
              >
                <div class="group">
                  <div>{{ data && data.length > 1 ? item.name : '' }}</div>
                  <p>{{ data && data.length > 1 ? item.jump_times : '' }}</p>
                </div>
              </div>
            </div>
            <div class="bottombox">
              <div>{{ data && data.length > 1 ? data[1].name : '' }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BigScreen>
</template>

<script>
import BigScreen from "../components/BigScreen.vue";
import websocket from "../utils/websocket";

export default {
  name: "GroupTwoBigScreen",
  components: {
    BigScreen,
  },
  data() {
    return {
      data: [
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
      if (receivedData.type === "UPDATE_GROUP_TWO_DATA") {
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
      window.electronAPI.receive('data-from-main', (data) => {
        if (data.type === "UPDATE_GROUP_TWO_DATA") {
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
      window.opener.postMessage({ type: "REQUEST_GROUP_TWO_DATA" }, "*");
    }
    
    // 添加键盘事件监听
    window.addEventListener("keydown", this.handleKeyDown);
    
    // 监听全局键盘事件
    if (window.ipcRenderer) {
      window.ipcRenderer.on('global-keydown', this.handleGlobalKeyDown);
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
      window.ipcRenderer.removeListener('global-keydown', this.handleGlobalKeyDown);
    }
  },
  methods: {
    handleClose() {
      window.close();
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
        baseFontSize = 200; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 180; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 150; // 小屏幕
      } else {
        baseFontSize = 80; // 超小屏幕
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
      adjustedFontSize = Math.max(adjustedFontSize, 80);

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
    }
  },
};
</script>

<style lang="scss" scoped>
@import "../style/common.scss";

.contentbox {
  width: 88%;
  margin: 110px auto 50px;
  background: url("../assets/PC-icon11.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding: 60px 50px 50px 50px;
  box-sizing: border-box;
}

.content {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  position: relative;
}

.timebox {
  width: 100%;
  position: absolute;
  top: -125px;
}

.time {
  font-size: 64px;
  font-weight: bold;
  color: #fff;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  width: 40%;
  height: 100px;
  line-height: 100px;
  margin: 0 auto;
  text-align: center;
  background: url("../assets/timeIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.matchbox1 {
  width: 620px;
  height: 560px;
  display: flex;
  background: url("../assets/PC-icon26.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  box-sizing: border-box;
  position: relative;
}

.markbox {
  position: absolute;
  top: -160px;
  left: 0px;
  width: 520px;
  height: 180px;
  background: url("../assets/PC-icon32.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.markbox2 {
  position: absolute;
  top: -160px;
  right: 0px;
  width: 520px;
  height: 180px;
  background: url("../assets/PC-icon32.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.matchbox2 {
  width: 620px;
  height: 560px;
  display: flex;
  background: url("../assets/PC-icon27.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  box-sizing: border-box;
}

.right1 {
  width: 90%;
  display: flex;
  flex-direction: column;
}

.right2 {
  width: 90%;
  margin-left: auto;
  margin-right: 0;
  display: flex;
  flex-direction: column;
}

.topbox1 {
  width: 100%;
  height: 230px;
  display: flex;
  margin: 20px 0 0 20px;
}

.signbox {
  width: 50px;
  height: 50px;
  line-height: 50px;
  text-align: center;
  border-radius: 50%;
  font-size: 20px;
  margin: 0 auto;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 800;
}

.numbox {
  display: flex;
  -webkit-text-stroke: 2px rgb(247, 93, 3);
  text-stroke: 2px rgb(247, 93, 3);
  background: linear-gradient(to bottom, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  font-weight: 900;
  line-height: 1;
  margin: 0 auto;
  text-align: center;
  font-family: Arial, Helvetica, sans-serif;
}

.topbox2 {
  width: 100%;
  height: 230px;
  display: flex;
  justify-content: flex-end;
  margin: 20px 0px 0px 0px;
  box-sizing: border-box;
  padding-right: 20px;
}

.numbox_container {
  width: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.vsbox {
  flex: 1;
  height: 560px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
}

.groupbox {
  height: 200px;
  width: 88%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding-bottom: 30px;
  box-sizing: border-box;
  border-bottom: 3px solid #999;
}

.box {
  color: #fff;
  width: 220px;
  height: 50px;
}

.group {
  width: 100%;
  height: 50px;
  line-height: 50px;
  padding: 0 10px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
}

.group div {
  font-size: 20px;
  font-weight: 600;
}

.group p {
  font-size: 20px;
  font-weight: 600;
  color: #ffc402;
}

.singleplayer {
  background-color: rgb(231 182 109 / 57%);
}

.singleplayer1 {
  background-color: rgba(126, 224, 248, 0.507);
}

.bottombox {
  color: #19e6ff;
  font-weight: 500;
  letter-spacing: 2px;
  font-family: "Microsoft YaHei", "Arial", sans-serif;
  max-width: 90%;
  white-space: nowrap;
  display: flex;
  width: 70%;
  margin: 0 auto;
  height: 70px;
  line-height: 70px;
  font-size: 20px;
  justify-content: space-between;
}

.tipbox {
  width: 40px;
  text-align: center;
  height: 40px;
  line-height: 40px;
}
</style>
