<template>
  <div class="header">
    <div class="logbox" :style="{ filter: isOnline == false ? 'grayscale(100%)' : '' }"></div>
    <div class="teambox1">{{ teamNo }}</div>
    <div class="titlebox">
      <div class="headbox">{{ localTitle || title }}</div>
    </div>
    <div class="teambox2">{{ groupNames }}</div>
    <div class="listbox">
      <div v-show="goTeam" class="list1" @click="goExcel"></div>
      <div v-show="goinstall" class="list2" @click="goInstall"></div>
    </div>
  </div>
</template>

<script>
import websocket from "../utils/websocket";
import { mapState } from "vuex";

export default {
  name: "TeamHeader",
  data() {
    return {
      teamNo: "",
      groupNames: "",
      localTitle: "",
      lastOnlineStatus: false, // 记录上一次的在线状态
      statusUpdateTimer: null, // 状态更新防抖定时器
    };
  },
  computed: {
    ...mapState(["isOnline", "language"]), // 从 Vuex 获取在线状态和语言设置
  },
  props: {
    goTeam: {
      type: Boolean,
      default: true,
    },
    goinstall: {
      type: Boolean,
      default: true,
    },
    title: {
      type: String,
      default: "",
    },
  },
  watch: {
    // 监听title属性变化，及时更新localTitle
    title: {
      handler(newTitle) {
        if (!this.localTitle && newTitle) {
          this.localTitle = newTitle;
        }
      },
      immediate: true
    },
    // 监听语言切换，更新标题显示
    language: {
      handler() {
        // 当语言切换时，重置localTitle以便重新从props获取
        this.localTitle = "";
        this.$nextTick(() => {
          this.localTitle = this.title || "";
        });
      }
    }
  },
  mounted() {
    // 初始化标题，优先使用localTitle，如果没有则使用props传入的title
    this.localTitle = this.title || "";
    
    // 初始化 lastOnlineStatus 为 Vuex 中的当前状态
    this.lastOnlineStatus = this.isOnline;

    // 使用全局事件监听，避免重复设置 websocket.onmessage
    this.handleWebSocketMessage = event => {
      try {
        const data = event.detail.data;
        // 如果WebSocket传来新的标题，则更新localTitle
        if (data.competition_set?.name && data.competition_set.name !== this.title) {
          this.localTitle = data.competition_set.name;
        }

        if (data.competitions?.number && data.competitions.number !== this.teamNo) {
          this.teamNo = data.competitions.number;
        }

        if (data.competitions?.project && data.competitions.project !== this.groupNames) {
          this.groupNames = data.competitions.project;
        }
        // 根据 Authentication 状态设置在线状态
        if (data.type === "deviceStatus") {
          let newOnlineStatus = false;
          if (data.Authentication !== "offline") {
            newOnlineStatus = true;
          }

          // 只有在状态真正发生变化时才更新，并添加防抖机制
          if (this.lastOnlineStatus !== newOnlineStatus) {
            // 清除之前的定时器
            if (this.statusUpdateTimer) {
              clearTimeout(this.statusUpdateTimer);
            }

            // 设置新的定时器，延迟更新状态
            this.statusUpdateTimer = setTimeout(() => {
              this.lastOnlineStatus = newOnlineStatus;
              // 将在线状态存储到 Vuex 中
              this.$store.dispatch("updateOnlineStatus", newOnlineStatus);
            }, 300); // 300ms防抖延迟
          }
        }
      } catch (e) {
        console.error("处理WebSocket消息时出错:", e);
      }
    };

    // 添加全局事件监听
    window.addEventListener("onmessageWS", this.handleWebSocketMessage);
  },

  beforeDestroy() {
    // 组件销毁时移除事件监听，避免内存泄漏
    if (this.handleWebSocketMessage) {
      window.removeEventListener("onmessageWS", this.handleWebSocketMessage);
    }
    // 清理定时器
    if (this.statusUpdateTimer) {
      clearTimeout(this.statusUpdateTimer);
    }
  },
  methods: {
    // 进入表格
    goExcel() {
      const message = {
        type: "resume",
      };
      const msg = JSON.stringify(message);
      websocket.sendWebsocket(msg);
      this.$router.replace("/competeTeamTbale");
    },
    // 进入设置
    goInstall() {
      this.$router.replace("/install");
      const message = {
        type: "resume",
      };
      const msg = JSON.stringify(message);
      websocket.sendWebsocket(msg);
    },
  },
};
</script>

<style scoped>
.header {
  width: 100%;
}
/* 你可以将原有样式复制到这里，或保留在父组件 */
.logbox {
  width: 220px;
  height: 60px;
  display: flex;
  float: right;
  position: absolute;
  top: 20px;
  left: 20px;
  background: url("../assets/PC-logo.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.teambox1 {
  width: 220px;
  height: 60px;
  line-height: 70px;
  position: absolute;
  top: 20px;
  left: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}

.titlebox {
  width: 100%;
  height: 120px;
  display: flex;
  box-sizing: border-box;
  padding: 0 40px;
  background: url("../assets/installTitle.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.headbox {
  width: 100%;
  height: 130px;
  margin: 10px auto 0;

  -webkit-text-stroke: 0.0125rem rgb(222, 222, 222);
  text-stroke: 0.0125rem rgb(222, 222, 222);
  background: linear-gradient(to bottom, rgb(235, 234, 234), rgb(169, 164, 173));
  color: transparent;
  -webkit-background-clip: text;
  font-size: 0.675rem;
  font-weight: bold;
  text-align: center;
  font-style: italic;
}

.teambox2 {
  width: auto;
  height: 60px;
  line-height: 70px;
  position: absolute;
  top: 20px;
  right: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}

.listbox {
  width: 160px;
  height: 55px;
  display: flex;
  justify-content: space-between;
  float: right;
  position: absolute;
  top: 30px;
  right: 30px;
}

.list1 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon3.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list1:hover {
  background: url("../assets/PC-icon4.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list2 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-shezhi01.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list2:hover {
  background: url("../assets/PC-shezhi02.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>