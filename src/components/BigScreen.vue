<template>
  <div class="bigscreen-container" ref="bigscreenContainer">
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
  },
  data() {
    return {
      // 用于保存处理WebSocket消息的函数引用
      handleWebSocketMessage: null,
    };
  },
  mounted() {
    // console.log("BigScreen组件已挂载");
    // console.log("slot内容:", this.$slots.default);

    // 进入全屏模式
    if (this.autoFullscreen) {
      this.attemptAutoFullscreen();
    }

    // 监听窗口大小变化
    window.addEventListener("resize", this.handleResize);

    // 初始化WebSocket连接
    this.initWebSocket();

    // 添加键盘事件监听
    window.addEventListener("keydown", this.handleKeyDown);
  },
  beforeDestroy() {
    // 移除事件监听
    window.removeEventListener("resize", this.handleResize);

    // 移除键盘事件监听
    window.removeEventListener("keydown", this.handleKeyDown);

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

    // 尝试自动进入全屏模式
    attemptAutoFullscreen() {
      // 延迟执行以确保页面完全加载
      setTimeout(() => {
        this.enterFullscreen();
      }, 1000);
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

    // 处理窗口大小变化
    handleResize() {
      // 窗口大小变化时的处理逻辑
      this.$emit("resize", {
        width: window.innerWidth,
        height: window.innerHeight,
      });
    },

    // 处理键盘事件
    handleKeyDown(event) {
      // F11 切换全屏
      if (event.key === "F11") {
        event.preventDefault();
        this.toggleFullscreen();
      }
      // ESC 退出全屏
      else if (event.key === "Escape") {
        if (document.fullscreenElement) {
          this.exitFullscreen();
        }
      }
    },

    // 切换全屏模式
    toggleFullscreen() {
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
.bigscreen-container {
  width: 100vw;
  height: 100vh;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  overflow: hidden;
  position: relative;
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