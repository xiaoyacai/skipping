<template>
  <BigScreen @close="handleClose">
    <div class="contentbox">
      <div class="content">
        <div class="timebox">
          <div class="time">{{ data[0] ? data[0].jump_time : '00:00.00' }}</div>
        </div>
        <div class="markbox" v-if="data[0] && data[0].ranking === 1"></div>
        <div class="markbox2" v-if="data[1] && data[1].ranking === 1"></div>
        <div class="matchbox1">
          <div class="right">
            <div class="topbox">
              <div>
                <div class="signbox">1</div>
                <div class="tipsbox1" v-if="data[0] && data[0].device_online === 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
            </div>
            <div class="num">
              <div
                class="numbox"
                :style="getAdaptiveNumberBoxStyle(data[0] ? data[0].jump_times : 0)"
              >{{ data[0] ? data[0].jump_times : 0 }}</div>
              <div class="tipsbox">{{ data[0] ? data[0].cal : 0 }}</div>
            </div>
            <div class="bottombox">
              <div class="marqueebox1">{{ data[0] ? data[0].group_name : '' }}</div>
            </div>
          </div>
          <div class="left">{{ data[0] ? data[0].name : '' }}</div>
        </div>
        <div class="vsbox">
          <div class="tipbox"></div>
        </div>
        <div class="matchbox2">
          <div class="left1">{{ data[1] ? data[1].name : '' }}</div>
          <div class="right">
            <div class="topbox1">
              <div class="mark">
                <div class="signbox">1</div>
                <div class="tipsbox1" v-if="data[1] && data[1].device_online === 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
            </div>
            <div class="num1">
              <div
                class="numbox"
                :style="getAdaptiveNumberBoxStyle(data[1] ? data[1].jump_times : 0)"
              >{{ data[1] ? data[1].jump_times : 0 }}</div>
              <div class="tipsbox">{{ data[1] ? data[1].cal : 0 }}</div>
            </div>
            <div class="bottombox">
              <div class="marqueebox2">{{ data[1] ? data[1].group_name : '' }}</div>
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
  name: "TeamTwoBigScreen",
  components: {
    BigScreen,
  },
  data() {
    return {
      data: [
        {
          device_online: 0,
          jump_times: 0,
          cal: 0,
          groups_id: 0,
          group_name: "",
          name: this.$store.state.language !== 1 ? "No Date" : "无数据",
          jump_time: "00:00.00",
        },
        {
          device_online: 0,
          jump_times: 0,
          cal: 0,
          groups_id: 0,
          group_name: "",
          name: this.$store.state.language !== 1 ? "No Date" : "无数据",
          jump_time: "00:00.00",
        },
      ],
      handleWebSocketMessage: null,
    };
  },
  mounted() {
    console.log("TeamTwoBigScreen组件已挂载");
    
    // 初始化WebSocket连接
    this.initWebSocket();
    
    // 从父窗口接收数据 (浏览器环境)
    window.addEventListener("message", event => {
      const receivedData = event.data;
      if (receivedData.type === "UPDATE_TEAM_TWO_DATA") {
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
        if (data.type === "UPDATE_TEAM_TWO_DATA") {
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
      console.log("向父窗口请求初始数据");
      window.opener.postMessage({ type: "REQUEST_TEAM_TWO_DATA" }, "*");
    } else if (window.electronAPI) {
      console.log("在Electron环境中运行，无需请求初始数据");
    } else {
      console.log("无法确定运行环境，不请求初始数据");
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
          try {
            const receivedData = event.detail.data;
            console.log("大屏WebSocket接收到数据:", receivedData);
            
            // 处理比赛数据更新
            if (receivedData.competitions && receivedData.competitions.groups) {
              const groups = receivedData.competitions.groups;
              // 确保至少有两条数据
              while (this.data.length < 2) {
                this.data.push({
                  device_online: 0,
                  jump_times: 0,
                  cal: 0,
                  groups_id: 0,
                  group_name: "",
                  name: this.$store.state.language !== 1 ? "No Date" : "无数据",
                  jump_time: "00:00.00",
                });
              }
              
              // 更新前两个组的数据
              for (let i = 0; i < Math.min(groups.length, 2); i++) {
                const group = groups[i];
                this.$set(this.data, i, {
                  device_online: group.device_online || 0,
                  jump_times: group.jump_times || 0,
                  cal: group.cal || 0,
                  groups_id: group.groups_id || 0,
                  group_name: group.group_name || "",
                  name: group.name || (this.$store.state.language !== 1 ? "No Date" : "无数据"),
                  jump_time: group.jump_time || "00:00.00",
                  ranking: group.ranking || 0,
                });
              }
            }
          } catch (e) {
            console.error("处理WebSocket消息时出错:", e);
          }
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
        baseFontSize = 130; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 100; // 小屏幕
      } else {
        baseFontSize = 60; // 超小屏幕
      }

      // 根据数字长度调整字体大小
      const numberStr = String(jumpTimes).replace(/\D/g, "");
      let adjustedFontSize = baseFontSize;

      if (numberStr.length >= 4) {
        adjustedFontSize = baseFontSize * 0.6; // 4位以上数字缩小60%
      } else if (numberStr.length >= 3) {
        adjustedFontSize = baseFontSize * 0.85; // 3位数字缩小40%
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

.marqueebox1 {
  //width:600px;
  margin-left: 20px;
  color: #fff;
  font-size: 24px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.marqueebox2 {
  // width:620px;
  margin-right: 20px;
  color: #fff;
  font-size: 24px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.contentbox {
  width: 88%;
  // height: 560px;
  // height: 65%;
  // height: 580px;
  margin: 120px auto 40px;
  background: url("../assets/PC-icon11.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  //   display: flex;
  //   justify-content: space-between;

  padding: 60px 50px 50px 50px;
  box-sizing: border-box;
}

.content {
  width: 100%;
  height: 100%;
  // background-color: rgb(12, 94, 12);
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
  color: #fff;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  width: 40%;
  font-size: 54px;
  font-weight: bold;
  height: 100px;
  line-height: 100px;
  margin: 0 auto;
  text-align: center;
  background: url("../assets/timeIcon1.png") no-repeat center center;
  background-size: 100% 100%;
}

.matchbox1 {
  cursor: pointer;
  // width: 580px;
  width: 620px;
  height: 560px;
  // height: 100%;
  // border: 1px solid #999;
  display: flex;
  background: url("../assets/PC-icon20.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: #ff512f;
  box-sizing: border-box;
  // flex-direction: column;
}

.matchbox2 {
  cursor: pointer;
  // width: 580px;
  width: 620px;
  height: 560px;
  // height: 100%;
  background: url("../assets/PC-icon21.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  display: flex;
  // flex-direction: column;
}

.right {
  width: 340px;
  // height: 100%;
  display: flex;
  flex-direction: column;
}

.topbox {
  width: 100%;
  // height: 220px;

  display: flex;
  //   justify-content: space-between;
  position: relative;
  margin: 20px 0 0 20px;
}

.topbox1 {
  // height: 220px;
  width: 100%;
  text-align: right;
}

.mark {
  // width: 50px;
  // float:right;
  // background-color:red;
  // position: absolute;
  // right: 0;
  float: right;
  margin: 20px 20px 0 0px;
}

.signbox {
  width: 50px;
  height: 50px;
  line-height: 50px;
  text-align: center;
  border-radius: 50%;
  // border: 1px solid green;
  font-size: 20px;
  margin: 0 auto;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 800;
}

.tipsbox1 {
  width: 18px;
  height: 18px;
  background-color: rgb(0, 255, 85);
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.tipsbox2 {
  width: 18px;
  height: 18px;
  background-color: #999;
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.markbox {
  position: absolute;
  top: -160px;
  left: 0px;
  width: 520px;
  // width:100%;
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
  // width:100%;
  height: 180px;
  background: url("../assets/PC-icon32.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.num {
  width: 80%;

  margin: auto 0;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  text-align: center;
  height: 220px;
  // background-color: #6e0434;
  margin-left: 80px;
}

.num1 {
  width: 80%;
  margin: auto 0;
  text-align: center;
  height: 220px;
  // background-color: #6e0434;
  margin-right: 80px;
}

.numbox {
  width: 100%;
  height: 85%;
  display: flex;
  justify-content: center;
  align-items: center;
  //   justify-content: center;
  //   align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);

  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 180px;
  font-weight: bold;
  text-align: center;
  line-height: 1;

  text-align: center;
}

.tipsbox {
  width: 100%;
  height: 60px;
  padding-bottom: 15px;
  box-sizing: border-box;
  border-bottom: 5px solid rgb(127, 172, 195);
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.numbox1 {
  display: flex;
  //   justify-content: center;
  //   align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);

  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 90px;
  font-weight: bold;
  line-height: 220px;
  margin-right: 120px;
}

.left {
  width: 200px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  margin: 0 auto;
  margin-top: 31%;
  background: url("../assets/PC-icon23.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  color: white;
  font-size: 30px;
  font-weight: bold;
}

.left1 {
  width: 200px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  margin: 0 auto;
  margin-top: 31%;
  background: url("../assets/PC-icon22.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  color: white;
  font-size: 30px;
  font-weight: bold;
}

.vsbox {
  flex: 1;
  height: 560px;
  text-align: center;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
}

.bottombox {
  display: flex;
  width: 70%;
  margin: 0 auto;
  height: 140px;

  display: flex;
  justify-content: space-between;

  //   height: 60px;
  line-height: 90px;
}

.tipbox {
  width: 40px;
  text-align: center;
  height: 40px;
  line-height: 40px;
}
</style>