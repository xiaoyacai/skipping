<template>
  <BigScreen @close="handleClose">
    <div class="timebox">{{ time }}</div>

    <div class="contentbox">
      <div class="matchbox" v-for="(item, index) in data" :key="index">
        <div class="rankingbox">
          <div :class="item.rankingClass">
            <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
          </div>
        </div>
        <div class="checkView">
          <div class="calbox">{{ item.cal }}</div>
          <div class="statusbox">
            <div class="signbox">{{ index + 1 }}</div>
            <div class="tipsbox1" v-if="item.device_online === 1 "></div>
            <div class="tipsbox2" v-else></div>
          </div>
        </div>
        <div class="viewbox">
          <div
            class="numbox"
            :style="getAdaptiveNumberBoxStyle(item.jump_times)"
          >{{ item.jump_times }}</div>
          <div class="namebox">{{ item.name }}</div>
          <div class="groupbox">{{ item.group_name }}</div>
        </div>
      </div>
    </div>
  </BigScreen>
</template>

<script>
import BigScreen from "../components/BigScreen.vue";
import websocket from "../utils/websocket";

export default {
  name: "TeamSixtyBigScreen",
  components: {
    BigScreen,
  },
  data() {
    return {
      time: 0,
      data: this.createEmptyData(), // 初始化空数据
      handleWebSocketMessage: null,
    };
  },
  mounted() {
    // 初始化WebSocket连接
    this.initWebSocket();

    // 从父窗口接收数据 (浏览器环境)
    window.addEventListener("message", event => {
      const receivedData = event.data;
      if (receivedData.type === "UPDATE_TEAM_SIXTY_DATA") {
        const newData = receivedData.data;
        // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
        if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
          // 如果是嵌套对象，则使用newData.data
          this.data = Array.isArray(newData) ? newData : newData.data;
          if (this.data.length > 0) {
            this.time = this.data[0].jump_time;
          }
        }
      }
    });

    // 从Electron主进程接收数据 (Electron环境)
    if (window.electronAPI && window.electronAPI.receive) {
      window.electronAPI.receive("data-from-main", data => {
        if (data.type === "UPDATE_TEAM_SIXTY_DATA") {
          const newData = data.data;
          // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
          if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
            // 如果是嵌套对象，则使用newData.data
            this.data = Array.isArray(newData) ? newData : newData.data;
            if (this.data.length > 0) {
              this.time = this.data[0].jump_time;
            }
          }
        }
      });
    }

    // 请求初始数据
    if (window.opener) {
      window.opener.postMessage({ type: "REQUEST_TEAM_SIXTY_DATA" }, "*");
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

    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 60; i++) {
        emptyData.push({
          groups_id: i + 1,
          name: this.$store.state.language !== 1 ? "No Date" : "无数据",
          group_name: "",
          jump_time: "00:00.00",
          cal: 0,
          status: "",
          device_online: 0,
          jump_times: 0,
          project: "",
          number: 0,
          list: [],
          isEmpty: true,
          ranking: 0,
          rankingClass: "",
        });
      }
      return emptyData;
    },

    // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 70; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 54; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 40; // 小屏幕
      } else {
        baseFontSize = 20; // 超小屏幕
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
      adjustedFontSize = Math.max(adjustedFontSize, 15);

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

<style scoped>
@import "../style/common.scss";
.timebox {
  width: 50%;
  height: 70px;
  line-height: 70px;
  text-align: center;
  color: rgb(255, 255, 255);
  font-size: 20px;
  background: url("../assets/timeIcon.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  z-index: 10;
  margin: 0 auto;
  margin-top: 20px;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  font-size: 62px;
  color: #fff;
  font-weight: bold;
}

.contentbox {
  width: 1780px;
  height: 80%;
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.rankingbox {
  width: 80px;
  height: 80px;
  position: absolute;
  bottom: 0;
  left: 0;
}

.matchbox {
  width: 170px;
  height: calc(100% / 6 - 5px);
  background: url("../assets/PC-thirtytwoIcon.png");
  padding: 2px 15px 10px;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: relative;
}

.statusbox {
  display: flex;
  align-items: center;
}

.signbox {
  width: 25px;
  height: 25px;
  line-height: 25px;
  text-align: center;
  border-radius: 50%;
  font-size: 16px;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 700;
  margin-right: 10px;
}

.tipsbox1 {
  width: 15px;
  height: 15px;
  background-color: rgb(0, 255, 85);
  border-radius: 50%;
  margin-top: 6px;
}

.tipsbox2 {
  width: 15px;
  height: 15px;
  background-color: #999;
  border-radius: 50%;
}

.viewbox {
  width: 100%;
  max-height: calc(100% - 25px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

.numbox {
  height: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);
  line-height: 1;
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  font-size: 90px;
  font-weight: bold;
}

.namebox {
  width: 80%;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: rgb(221, 221, 231);
}

.checkView {
  height: 25px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
}

.calbox {
  color: #fff;
  font-weight: bold;
  font-size: 16px;
}

.groupbox {
  font-size: 12px;
  color: #19e6ff;
}

.rankingtext {
  font-size: 36px;
}
</style>