<template>
  <div
    class="bigscreen-container"
    :class="{ 'fullscreen': autoFullscreen }"
    ref="bigscreenContainer"
  >
    <TeamHeader :goTeam="false" :goinstall="false" />

    <slot></slot>
  </div>
</template>

<script>
import TeamHeader from "./TeamHeader.vue";
import websocket from "../utils/websocket";

export default {
  components: { TeamHeader },
  name: "BigScreen",
  props: {
    // 控制是否自动全屏
    autoFullscreen: {
      type: Boolean,
      default: true,
    },
    // 控制是否显示关闭按钮
    showCloseButton: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      // 用于保存处理WebSocket消息的函数引用
      handleWebSocketMessage: null,
    };
  },
  mounted() {
    // 进入全屏模式
    if (this.autoFullscreen) {
      this.enterFullscreen();
    }

    // 监听窗口大小变化
    window.addEventListener("resize", this.handleResize);

    // 初始化WebSocket连接
    this.initWebSocket();
  },
  beforeDestroy() {
    // 移除事件监听
    window.removeEventListener("resize", this.handleResize);

    // 移除WebSocket消息监听
    if (this.handleWebSocketMessage) {
      window.removeEventListener("onmessageWS", this.handleWebSocketMessage);
    }

    // 关闭WebSocket连接
    if (websocket) {
      websocket.close();
    }
  },
  methods: {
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
        };

        window.addEventListener("onmessageWS", this.handleWebSocketMessage);
      } catch (e) {
        console.error("初始化WebSocket连接时出错:", e);
      }
    },

    // 更新Header数据
    updateHeaderData(payload) {
      if (payload.title !== undefined) {
        this.$emit("update:headerTitle", payload.title);
      }
      if (payload.teamNo !== undefined) {
        this.$emit("update:headerTeamNo", payload.teamNo);
      }
      if (payload.groupNames !== undefined) {
        this.$emit("update:headerGroupNames", payload.groupNames);
      }
      if (payload.isOnline !== undefined) {
        this.$emit("update:headerIsOnline", payload.isOnline);
      }
    },

    // 进入全屏模式
    enterFullscreen() {
      const element = this.$refs.bigscreenContainer;

      // 首先尝试标准全屏API
      if (element.requestFullscreen) {
        element.requestFullscreen().catch(err => {
          console.warn("无法进入全屏模式:", err);
        });
      } else if (element.mozRequestFullScreen) {
        // Firefox
        element.mozRequestFullScreen();
      } else if (element.webkitRequestFullscreen) {
        // Chrome, Safari and Opera
        element.webkitRequestFullscreen();
      } else if (element.msRequestFullscreen) {
        // IE/Edge
        element.msRequestFullscreen();
      }
    },

    // 退出全屏模式
    exitFullscreen() {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    },

    // 处理窗口大小变化
    handleResize() {
      // 窗口大小变化时的处理逻辑
      this.$emit("resize", {
        width: window.innerWidth,
        height: window.innerHeight,
      });
    },

    // 关闭大屏
    close() {
      this.$emit("close");
    },
  },
};
</script>

<style scoped>
.bigscreen-container {
  width: 100vw;
  height: 100vh;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  overflow: hidden;
}

.bigscreen-container.fullscreen {
  width: 100vw;
  height: 100vh;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.content-wrapper {
  width: 100%;
  height: 90%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  flex-direction: column;
}

.close-button {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  font-size: 20px;
}

.close-button:hover {
  background: rgba(255, 0, 0, 0.8);
}
</style>