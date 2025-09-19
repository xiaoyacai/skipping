<template>
  <BigScreen @close="handleClose">
    <div class="contentbox">
      <div class="matchbox" v-for="(item, index) in matchList" :key="index">
        <div class="substancebox">
          <div class="timebox">{{ item.jump_time }}</div>
          <div class="cla_box">
            <div>{{ item.cal }}</div>
          </div>
          <div class="statusbox">
            <div class="signbox">{{ index + 1 }}</div>
            <div class="tipsbox1" v-if="item.online == 1"></div>
          </div>
          <div class="rankingbox">
            <div :class="item.rankingClass">
              <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
            </div>
          </div>
          <div class="center_box">
            <div class="viewbox">
              <div
                class="numbox"
                :style="getAdaptiveNumberBoxStyle(item.jump_times)"
              >{{ item.jump_times }}</div>
              <div class="name_img">
                <div class="namebox">{{ item.name }}</div>
                <div class="imgbox">
                  <!-- 静态图片 -->
                  <img
                    class="imgContainer"
                    :class="{ 'gray-img': item.device_online === 0 }"
                    v-if="item.status !== 'running' || item.device_online === 0"
                    :src="require(`../assets/staticChild${(index % 4) + 1}.png`)"
                  />
                  <!-- 动态图片 -->
                  <img
                    class="imgContainer"
                    :class="{ 'gray-img': item.device_online === 0 }"
                    v-if="item.status === 'running' && item.device_online === 1"
                    :src="require(`../assets/childIcon${(index % 4) + 1}.gif`)"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="checkView">
            <div class="group_box">
              <div class="group-name" :ref="`groupName${index}`">{{ item.group_name }}</div>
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
import { watchTextSize } from "../utils/fontSizeUtils";

export default {
  name: "TeamEightBigScreen",
  components: {
    BigScreen,
  },
  data() {
    return {
      matchList: this.createEmptyData(), // 初始化空数据
      wsMessage: "", // websocket消息内容
      // 添加防抖定时器
      fontAdjustTimer: null,
      // 记录已调整过的组名
      adjustedGroupNames: new Set(),
      handleWebSocketMessage: null,
    };
  },
  mounted() {
    // 初始化WebSocket连接
    this.initWebSocket();

    // 从父窗口接收数据 (浏览器环境)
    window.addEventListener("message", event => {
      const receivedData = event.data;
      if (receivedData.type === "UPDATE_TEAM_EIGHT_DATA") {
        const newData = receivedData.data;
        // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
        if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
          // 如果是嵌套对象，则使用newData.data
          this.matchList = Array.isArray(newData) ? newData : newData.data;
          this.$nextTick(() => {
            this.adjustGroupNameFontSize();
          });
        }
      }
    });

    // 从Electron主进程接收数据 (Electron环境)
    if (window.electronAPI && window.electronAPI.receive) {
      window.electronAPI.receive('data-from-main', (data) => {
        if (data.type === "UPDATE_TEAM_EIGHT_DATA") {
          const newData = data.data;
          // 检查数据是否为数组，或者是否为Vue响应式对象但包含数组
          if (Array.isArray(newData) || (newData && newData.constructor === Object && Array.isArray(newData.data))) {
            // 如果是嵌套对象，则使用newData.data
            this.matchList = Array.isArray(newData) ? newData : newData.data;
            this.$nextTick(() => {
              this.adjustGroupNameFontSize();
            });
          }
        }
      });
    }

    // 请求初始数据
    if (window.opener) {
      window.opener.postMessage({ type: "REQUEST_TEAM_EIGHT_DATA" }, "*");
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

    // 清理定时器
    if (this.fontAdjustTimer) {
      clearTimeout(this.fontAdjustTimer);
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
         
        };

        window.addEventListener("onmessageWS", this.handleWebSocketMessage);
      } catch (e) {
        console.error("初始化WebSocket连接时出错:", e);
      }
    },

    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 8; i++) {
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

    // 调整group-name字体大小（带防抖）
    adjustGroupNameFontSize() {
      // 清除之前的定时器
      if (this.fontAdjustTimer) {
        clearTimeout(this.fontAdjustTimer);
      }

      // 设置新的定时器，防抖处理
      this.fontAdjustTimer = setTimeout(() => {
        this.$nextTick(() => {
          this.matchList.forEach((item, index) => {
            const refName = `groupName${index}`;
            const element = this.$refs[refName];

            // 处理元素可能是数组的情况
            let targetElement = element;
            if (Array.isArray(element)) {
              targetElement = element[0]; // 取第一个元素
            }

            // 检查是否已经调整过这个组名，避免重复调整
            const groupKey = `${index}-${item.group_name}`;
            if (targetElement && item.group_name && item.group_name.trim() !== "" && !this.adjustedGroupNames.has(groupKey)) {
              try {
                watchTextSize(targetElement, {
                  initialSize: 24,
                  minSize: 8,
                  step: 1,
                  widthThreshold: 100, // 当文字宽度超过100%时开始缩小字体
                  text: item.group_name,
                });
                // 记录已调整过的组名
                this.adjustedGroupNames.add(groupKey);
              } catch (error) {
                console.warn(`Failed to adjust font size for ${refName}:`, error);
              }
            }
          });
        });
      }, 100); // 100ms 防抖延迟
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

<style scoped>
::v-deep .el-checkbox-group {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  color: black !important;
  font-size: 16px;
}
</style>
<style lang="scss" scoped>
@import "../style/common.scss";

.contentbox {
  width: 87%;
  height: 78%;
  margin: 20px auto 0px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.matchbox {
  margin-top: 20px;
  width: 370px;
  height: 50%;
  display: flex;
  flex-direction: column;
  position: relative;
}

.timebox {
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  display: inline-block;
  z-index: 20;
  width: 100%;
  line-height: 55px;
  text-align: center;
  color: white;
  font-size: 44px;
  font-weight: bold;
  position: absolute;
  top: 2%;
}

.substancebox {
  flex: 1;
  background: url("../assets/PC-8rendi.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: relative;
  box-sizing: border-box;
  position: relative;
}

.cla_box {
  position: absolute;
  top: 18%;
  font-size: 24px;
  font-weight: bold;
  color: #cbb4e7;
  width: 100%;
  text-align: center;
}

.statusbox {
  width: 50px;
  position: absolute;
  top: 18%;
  left: 8%;
}

.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border-radius: 50%;
  font-size: 20px;
  margin: 0 auto;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 800;
}

.tipsbox1 {
  width: 15px;
  height: 15px;
  background-color: rgb(0, 255, 85);
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.name_img {
  display: flex;
  height: 20%;
  width: 100%;
  flex: 1;
  position: relative;
}

.center_box {
  position: absolute;
  width: 100%;
  top: 20%;
  height: calc(100% - 40%);
  cursor: pointer;
}

.rankingbox {
  position: absolute;
  top: 60%;
  left: 5%;
  width: 120px;
  height: 110px;
  line-height: 80px;
  text-align: center;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}

.rankingtext {
  font-size: 54px;
  font-family: "Arial Black", "Impact", "Arial", sans-serif;
  font-weight: bold;
  letter-spacing: 2px;
  color: #e6f7ff;
  background: linear-gradient(to bottom, #96c5d4 0%, #184859 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  border-radius: 10px;

  filter: drop-shadow(0 0 8px #b8e0f9);

  /* 1px黑色描边 */
  -webkit-text-stroke: 1px #326f85;
  text-stroke: 1px #326f85;
  /* 非标准，部分浏览器支持 */

  /* 兼容性补充：text-shadow 也保留 */
  text-shadow: 0 0 8px #6fa3c7, 0 0px 2px #fff, 0 4px 12px #3a5a6c;

  /* 向上移动文字 */
  transform: translateY(5px);
}

.viewbox {
  width: 80%;
  height: 100%;
  position: relative;
  margin: 0 auto;
  padding-top: 10px;
  display: block;
}

.imgbox {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 65px;
  height: 100px;
  z-index: 1;
}

.imgContainer {
  width: 65px;
  height: 100px;
  margin-right: 0;
}

.gray-img {
  filter: grayscale(1);
}

.numbox {
  width: 100%;
  max-width: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  height: 80%;
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  font-weight: bold;
  overflow: hidden;
  white-space: nowrap;

  /* 响应式最大宽度 */
  @media (max-width: 1366px) {
    max-width: 250px;
  }

  @media (max-width: 1024px) {
    max-width: 200px;
  }

  @media (max-width: 768px) {
    max-width: 150px;
  }
}

.namebox {
  position: absolute;
  left: 0;
  bottom: 10px;
  width: 100%;
  text-align: center;
  font-size: 30px;
  font-weight: bold;
  color: rgb(221, 221, 231);
  z-index: 2;
}

.checkView {
  text-align: center;
  line-height: 40px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  bottom: 6%;
}

.group_box {
  width: 85%;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.group-name {
  color: #19e6ff;
  font-weight: 500;
  letter-spacing: 2px;
  font-family: "Microsoft YaHei", "Arial", sans-serif;
  max-width: 100%;
  white-space: nowrap;
  text-align: center;
}
</style>