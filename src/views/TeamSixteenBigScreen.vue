<template>
  <BigScreen @close="handleClose">
    <div class="contentbox">
      <div class="matchbox" v-for="(item, index) in data" :key="index">
        <div class="rankingbox">
          <div :class="item.rankingClass">
            <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
          </div>
        </div>
        <div class="timebox">{{ item.jump_time }}</div>
        <div class="statusbox">
          <div class="signbox">{{ index + 1 }}</div>
          <div class="consumebox">{{ item.cal }}</div>
          <div class="tipsbox2" v-if="item.device_online === 0"></div>
          <div class="tipsbox1" v-else></div>
        </div>

        <div class="viewbox">
          <div
            class="numbox"
            :style="getAdaptiveNumberBoxStyle(item.jump_times)"
          >{{ item.jump_times }}</div>
          <div class="namebox">{{ item.name }}</div>
        </div>
        <div class="checkView">
          <div
            class="group-name"
            :ref="`groupName_${item.groups_id}`"
            :style="{ fontSize: item.groupNameFontSize + 'px' }"
          >{{ item.group_name }}</div>
        </div>
      </div>
    </div>
  </BigScreen>
</template>

<script>
import BigScreen from "../components/BigScreen.vue";
import websocket from "../utils/websocket";

export default {
  name: "TeamSixteenBigScreen",
  components: {
    BigScreen,
  },
  data() {
    return {
      data: [],
      handleWebSocketMessage: null,
    };
  },
  computed: {
    dataLength() {
      const length = this.data.length;
      //console.log("数据长度变化:", length);
      return length;
    },
  },
  watch: {
    data: {
      handler(newData, oldData) {
        //console.log("数据发生变化:", { newData, oldData });
      },
      deep: true,
    },
  },
  mounted() {
    //console.log("TeamSixteenBigScreen 组件已挂载");
    // 初始化WebSocket连接
    this.initWebSocket();

    // 从父窗口接收数据 (浏览器环境)
    window.addEventListener("message", event => {
      const receivedData = event.data;
      //console.log("副屏通过postMessage接收到消息:", receivedData);

      if (receivedData.type === "REQUEST_TEAM_SIXTEEN_DATA") {
        //console.log("副屏收到主屏数据请求");
      } else if (receivedData.type === "UPDATE_TEAM_SIXTEEN_DATA") {
        const newData = receivedData.data;
        // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
        if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
          //console.log(`副屏开始更新团队十六人数据，共 ${Array.isArray(newData) ? newData.length : newData.data.length} 条`);
          // 如果是嵌套对象，则使用newData.data
          this.data = Array.isArray(newData) ? newData : newData.data;
          //console.log("副屏更新数据完成:", this.data);

          // 数据更新后执行自适应样式调整
          this.$nextTick(() => {
            this.updateAdaptiveStyles();
          });
        } else {
          console.warn("副屏收到 UPDATE_TEAM_SIXTEEN_DATA 消息，但数据格式无效:", newData);
        }
      } else {
        //console.log("副屏收到未知类型的消息:", receivedData.type);
      }
    });

    // 从Electron主进程接收数据 (Electron环境)
    if (window.electronAPI && window.electronAPI.receive) {
      window.electronAPI.receive("data-from-main", data => {
        //console.log("副屏通过Electron IPC接收到数据:", data);
        if (data.type === "UPDATE_TEAM_SIXTEEN_DATA") {
          const newData = data.data;
          // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
          if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
            //console.log("更新前的data长度:", this.data.length);
            // 如果是嵌套对象，则使用newData.data
            this.data = Array.isArray(newData) ? newData : newData.data;
            //console.log(`副屏通过IPC更新数据完成，新数据长度: ${this.data.length}`);

            // 使用$nextTick确保DOM更新完成后再检查
            this.$nextTick(() => {
              //console.log("DOM更新完成后的data:", this.data);
              // 数据更新后执行自适应样式调整
              this.updateAdaptiveStyles();
            });
          } else {
            console.warn("通过IPC收到 UPDATE_TEAM_SIXTEEN_DATA 消息，但数据不是数组:", newData);
          }
        }
      });
    }

    // 请求初始数据
    if (window.opener) {
      //console.log("副屏正在向主屏请求初始数据...");
      window.opener.postMessage({ type: "REQUEST_TEAM_SIXTEEN_DATA" }, "*");
    }

    // 添加键盘事件监听
    window.addEventListener("keydown", this.handleKeyDown);

    // 监听全局键盘事件
    if (window.ipcRenderer) {
      window.ipcRenderer.on("global-keydown", this.handleGlobalKeyDown);
    }
  },
  beforeDestroy() {
    //console.log("TeamSixteenBigScreen 组件即将销毁，正在清理资源...");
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
          //console.log("BigScreen收到WebSocket消息:", event.detail.data);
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
        baseFontSize = 140; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 100; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 80; // 小屏幕
      } else {
        baseFontSize = 60; // 超小屏幕
      }

      // 根据数字长度调整字体大小
      const numberStr = String(jumpTimes).replace(/\D/g, "");
      let adjustedFontSize = baseFontSize;

      if (numberStr.length >= 4) {
        adjustedFontSize = baseFontSize * 0.5; // 4位以上数字缩小60%
      } else if (numberStr.length >= 3) {
        adjustedFontSize = baseFontSize * 0.7; // 3位数字缩小40%
      }

      // 确保字体大小不会太小
      adjustedFontSize = Math.max(adjustedFontSize, 60);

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

    // 更新自适应样式
    updateAdaptiveStyles() {
      //console.log("执行自适应样式更新");
      // 更新组名的字体大小
      this.updateGroupNameFontSize();
    },

    // 更新组名字体大小
    updateGroupNameFontSize() {
      this.$nextTick(() => {
        this.data.forEach(item => {
          const element = this.$refs[`groupName_${item.groups_id}`];
          if (element && element[0]) {
            const elementDOM = element[0];
            const parentWidth = elementDOM.parentElement.offsetWidth * 0.8; // 留出checkbox空间
            const parentHeight = 60; // 增大最大高度限制

            // 设置初始样式，增大初始字体大小
            elementDOM.style.fontSize = "30px";
            elementDOM.style.whiteSpace = "normal";
            elementDOM.style.wordBreak = "break-all";
            // 检查是否超出宽度或高度，调整最小字体大小
            let fontSize = 30;
            while ((elementDOM.scrollWidth > parentWidth || elementDOM.scrollHeight > parentHeight) && fontSize > 18) {
              fontSize -= 1;
              elementDOM.style.fontSize = fontSize + "px";
            }

            // 确保最小字体大小
            fontSize = Math.max(fontSize, 18);
            this.$set(item, "groupNameFontSize", fontSize);
          }
        });
      });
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

<style scoped  lang="scss">
@import "../style/common.scss";
.fullscreen-button-container {
  text-align: center;
  margin-bottom: 20px;
}

.fullscreen-button {
  padding: 10px 20px;
  font-size: 18px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.fullscreen-button:hover {
  background-color: #66b1ff;
}

.el-checkbox .el-checkbox__inner {
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.el-checkbox .el-checkbox__inner::after {
  height: 10px;
  left: 6px;
}

::v-deep .el-checkbox-group {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  color: black !important;
  font-size: 16px;
}
::v-deep .el-checkbox__label {
  padding: 0;
  width: 0;
  font-size: 0;
}

::v-deep .el-checkbox__inner {
  width: 20px !important;
  /* 调大宽度 */
  height: 20px !important;
  background-color: rgb(74, 53, 132) !important;
  /* 未选中时的背景色 */

  border: none !important;
  /* 去掉边框 */
  box-shadow: none !important;
}

::v-deep .el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: rgb(160, 130, 243) !important;
  /* 选中时的颜色（可自定义） */
  border: none !important;
}

::v-deep .el-checkbox__inner::after {
  border-color: #fff !important;
  /* 对勾为白色 */
  left: 7px !important;
  /* 对勾位置适配大尺寸 */
  top: 2px !important;
  width: 6px !important;
  height: 12px !important;
}
.timebox {
  position: absolute;
  width: 100%;
  height: 50px;
  top: -20px;
  left: 0;
  line-height: 50px;
  text-align: center;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  font-size: 34px;
  color: #fff;
  font-weight: bold;
  background: url("../assets/timeIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.contentbox {
  flex-wrap: wrap;
  // width: 86%;
  width: 1740px;
  height: 80%;
  // height: 600px;
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  // background-color: aquamarine;
}
.matchbox {
  position: relative;
  width: 200px;
  // height: 300px;
  height: 50%;
  //border: 1px solid #999;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  margin-top: 40px;
  padding: 30px 15px 20px;
  box-sizing: border-box;
  background: url("../assets/sixteenIcon.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.rankingbox {
  width: 80px;
  height: 80px;
  right: 0;
  position: absolute;
}
.statusbox {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 6px 0 0;
  box-sizing: border-box;
  // background-color: rgb(0, 255, 85);
}
.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border-radius: 50%;
  // border: 1px solid green;
  font-size: 20px;
  // margin: 0 auto;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 800;
}
.tipsbox1 {
  width: 15px;
  height: 15px;
  background-color: rgb(0, 255, 85);
  border-radius: 50%;
  // margin: auto 0;
  margin-top: 6px;
}
.tipsbox2 {
  width: 15px;
  height: 15px;
  background-color: #999;
  border-radius: 50%;
}
.consumebox {
  position: absolute;
  width: 100%;
  text-align: center;
  float: right;
  font-size: 18px;
  font-weight: bold;
  color: rgb(221, 221, 231);
}
.viewbox {
  cursor: pointer;
  width: 100%;
  height: 70%;
  // background-color: burlywood;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
  justify-content: space-around;
}

.numbox {
  // flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);
  line-height: 130px;
  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 130px;
  font-weight: bold;
}
.namebox {
  width: 80%;
  // line-height: 40px;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  color: rgb(221, 221, 231);
  // border-bottom: 4px solid rgb(209, 204, 226);
}
.checkView {
  height: 50px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #19e6ff;
  margin: 0 auto;
  text-align: center;
}
.group-name {
  width: 100%;
  text-align: center;
}
.rankingtext {
  font-size: 36px;
  transform: translateY(5px);
}
</style>