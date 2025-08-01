<template>
  <div class="operatebox">
    <div class="musicbox">
      <div class="music">
        <div class="mp3box" @click="togglePlay">
          <span v-if="src">{{ fileName }}</span>
          <audio ref="audioElement" @ended="onEnded" @timeupdate="onTimeUpdate">
            <source :src="src" type="audio/mpeg" />
          </audio>
        </div>
        <div class="applybox">
          <i v-if="isPlay" class="el-icon-video-pause" @click="pauseAudio"></i>
          <i v-else class="el-icon-video-play" @click="playAudio"></i>
        </div>
      </div>
    </div>
    <div class="box">
      <div
        :class="['smallbox', { gray: activeButton[0] === 0 }]"
        @click="clickEvent('nextgroup', 0)"
      >
        {{
        $store.state.language == 1 ? 'Next' : '下一组' }}
      </div>
    </div>
    <div class="box">
      <div
        :class="['smallbox', { gray: activeButton[1] === 0 }]"
        @click="clickEvent('start', 1)"
      >{{ $store.state.language == 1 ? 'Start' : '开始' }}</div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[2] === 0 }]" @click="clickEvent('reset', 2)">
        {{
        $store.state.language
        == 1 ? 'Reset' : '复位' }}
      </div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[3] === 0 }]" @click="clickEvent('add', 3)">
        {{ $store.state.language
        ==
        1 ? 'Add' : '加' }}
      </div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[4] === 0 }]" @click="clickEvent('minus', 4)">
        {{
        $store.state.language
        == 1 ? 'Subtract' : '减' }}
      </div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[5] === 0 }]" @click="clickEvent('confirm', 5)">
        {{
        $store.state.language == 1 ? 'Confirm' : '确认得分' }}
      </div>
    </div>
    <!-- <div class="connectbox">
      <div class="box1">
        <div class="smallbox1" @click="clickEvent('reststart')">{{ $store.state.language == 1 ? 'Again' : '重跳' }}</div>
      </div>
      <div class="specialbox"></div>

    </div>-->
  </div>
</template>

<script>
import websocket from "../utils/websocket";
import startendAudio from "../assets/video/startend.MP3";
export default {
  name: "OperateBox",
  data() {
    return {
      audioStatus: "",
      src: startendAudio,
      isPlay: false,
      audioElement: null,
      fileName: "startend.mp3",
      activeButton: [0, 1, 0, 0, 0, 0],
      confirmDialogVisible: true, // 新增：控制弹框显示状态
    };
  },

  props: {
    athleteList: { type: Array, default: () => [] }, // 从父组件接收运动员列表（索引）
  },
  mounted() {
    //初始化连接
    websocket.initWebSocket();
    window.addEventListener("onmessageWS", this.handleWebsocketMessage);
  },
  beforeDestroy() {
    // 离开页面前取消监听 & 关闭连接
    window.removeEventListener("onmessageWS", this.handleWebsocketMessage);
    websocket.close(); // 主动断开连接
  },
  methods: {
    //接受websocket信息
    handleWebsocketMessage(event) {
      const data = event.detail.data;
      const messageType = data.type;

      // 打印完整的WebSocket消息
      // console.log(`[WebSocket 消息] 类型: ${messageType}`, data);

      // 处理websocket返回数据根据不同的type进行处理
      switch (messageType) {
        case "gameInfo":
          // ✅ 提取并存储 competitions.number 到 Vuex
          if (data.competitions && data.competitions.number) {
            this.$store.commit("SET_COMPETE_TEAM_SELECTED_NUMBER", data.competitions.number);
          }
          break;
        case "result":
          if (data.result === "error") {
            const message = data.name ? data.info : data.info;
            const messageConfig = {
              message: message,
              type: data.result,
              duration: data.result === "success" ? 2000 : 3000,
            };
            this.$message(messageConfig);
          }
          // 根据不同的result执行不同的逻辑
          if (data.result) {
            switch (data.result) {
              case "button":
                this.activeButton = data.info;
                if (data.name === "end") {
                  // this.confirmDialogVisible = true; // 重置弹框状态
                  this.playAudio(); // 播放音频
                }
                break;
              case "confirm":
                this.confirmDialogVisible = false;
                this.$confirm(data.info, "提示", {
                  confirmButtonText: "确定",
                  cancelButtonText: "取消",
                  type: "warning",
                })
                  .then(() => {
                    // 用户点击确定
                    // 播放音频
                    const confirmMessage = {
                      type: "start",
                      Compulsory: 1,
                    };
                    const msg = JSON.stringify(confirmMessage);
                    websocket.sendWebsocket(msg);

                    // this.confirmDialogVisible = true;
                    return;
                    //   console.log('发送确认消息:', msg);
                    // 这里可以添加确认后的回调逻辑
                  })
                  .catch(() => {
                    this.confirmDialogVisible = false;
                  });
                break;
              case "success":
                console.log("start", data);
                if (data.name === "start") {
                  console.log("start2", data);
                  this.playAudio(); // 播放音频}
                }
            }
          }

          break;
        case "add":
          messageConfig.message = data.info;
          break;
        case "minus":
          messageConfig.message = data.info;
          break;
          // default:
          //   console.log('未处理的WebSocket消息类型:', messageType, data);
          break;
      }
    },

    //按钮发送websocket
    clickEvent(type, index) {
      if (this.activeButton[index] === 0) {
        // 按钮处于禁用状态，不执行任何操作
        return;
      }
      const message = { type };

      if (type === "add" || type === "minus") {
        // 判断athleteList是否为空
        if (!this.athleteList || this.athleteList.length === 0) {
          this.$message({
            message: this.$store.state.language == 1 ? "No athlete selected" : "未选择运动员",
            type: "error",
            duration: 2000,
          });
          return;
        }
        // 按钮发送websocket
        message.idlist = this.athleteList;
      } else if (type === "start") {
        message.Compulsory = 0; // 当类型为'start'时添加Compulsory字段
        // 判断弹框是否显示，显示则不播放音频
        // if (this.confirmDialogVisible === false) {
        //   this.playAudio()
        // }
      }
      const msg = JSON.stringify(message);
      websocket.sendWebsocket(msg);
      console.log("this.athleteList", msg);
    },
    playAudio() {
      this.$refs.audioElement.play();
      this.isPlay = true;
      console.log("开始播放", this.isPlay, this.src);
    },
    pauseAudio() {
      this.$refs.audioElement.pause();
      this.isPlay = false;
      console.log("暂停播放", this.isPlay);
    },
    togglePlay() {},
    onEnded() {
      this.isPlay = false;
      this.confirmDialogVisible = false; // 音频播放结束时重置状态
    },
    onTimeUpdate() {
      // 可选
    },
  },
};
</script>
<style>
.el-message--success {
  background-color: white !important;
  font-size: 16px;

  border: none !important;
}

.el-message--success .el-message__content {
  color: #000000 !important;
  font-size: 16px !important;
  font-weight: 500 !important;
}

.el-message--error {
  background-color: white !important;
  font-size: 16px;
}

.el-message--error .el-message__content {
  color: red !important;
}
</style>
<style scoped>
@import "../style/common.scss";

.operatebox {
  width: 90%;
  box-sizing: border-box;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  margin: 0 auto 10px;
}

.musicbox {
  width: 300px;
  height: 65px;
  background: url("../assets/PC-icon17.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.music {
  width: 280px;
  height: 55px;
  margin: auto;
  margin-top: 6px;
  background: url("../assets/PC-icon18.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  display: flex;
}

.mp3box {
  width: 80%;
  height: 52px;
  line-height: 55px;
  color: white;
  text-align: center;
  cursor: pointer;
}

.applybox {
  width: 30px;
  height: 40px;
  margin: auto 0;
  margin-left: 10px;
  display: flex;
  align-items: center;
}

.applybox .el-icon-video-pause,
.applybox .el-icon-video-play,
.applybox .el-icon-setting {
  font-size: 30px;
  color: white;
}

.gray {
  filter: grayscale(100%);
}

.box {
  width: 200px;
  height: 65px;
  background: url("../assets/PC-icon12.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  box-sizing: border-box;
}

.smallbox {
  width: 140px;
  height: 55px;
  line-height: 50px;
  background: url("../assets/overallIcon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin: auto;
  margin-top: 6px;
  text-align: center;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.connectbox {
  width: 320px;
  height: 65px;
  display: flex;
}

.box1 {
  width: 220px;
  height: 65px;
  background: url("../assets/PC-icon14.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  cursor: pointer;
}

.smallbox1 {
  width: 140px;
  height: 55px;
  line-height: 50px;
  background: url("../assets/overallIcon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: 6px;
  margin-left: 22px;
  text-align: center;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.specialbox {
  flex: 1;
  height: 90px;
  background: url("../assets/PC-icon16.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: -25px;
  cursor: pointer;
}

.specialbox:hover {
  flex: 1;
  height: 90px;
  background: url("../assets/PC-icon15.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: -25px;
}
</style>