<template>
  <div class="operatebox">
    <div class="musicbox">
      <div class="music">
        <div class="mp3box" @click="togglePlay">
          <span v-if="src" @click="goTomusic" class="audio-name">{{ audioName }}</span>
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
      >{{ $store.state.language == 1 ? 'Next' : '下一组' }}</div>
    </div>
    <div class="box">
      <div
        :class="['smallbox', { gray: activeButton[1] === 0 }]"
        @click="clickEvent('start', 1)"
      >{{ $store.state.language == 1 ? 'Start' : '开始' }}</div>
    </div>
    <div class="box">
      <div
        :class="['smallbox', { gray: activeButton[2] === 0 }]"
        @click="clickEvent('reset', 2)"
      >{{ $store.state.language == 1 ? 'Reset' : '复位' }}</div>
    </div>
    <div class="box">
      <div
        :class="['smallbox', { gray: activeButton[3] === 0 }]"
        @click="clickEvent('add', 3)"
      >{{ $store.state.language == 1 ? 'Add' : '加' }}</div>
    </div>
    <div class="box">
      <div
        :class="['smallbox', { gray: activeButton[4] === 0 }]"
        @click="clickEvent('minus', 4)"
      >{{ $store.state.language == 1 ? 'Subtract' : '减' }}</div>
    </div>
    <div class="box">
      <div
        :class="['smallbox', { gray: activeButton[5] === 0 }]"
        @click="clickEvent('confirm', 5)"
      >{{ $store.state.language == 1 ? 'Confirm' : '确认得分' }}</div>
    </div>
  </div>
</template>

<script>
import websocket from "../utils/websocket";
import startendAudio from "../assets/video/startend.MP3";
import { getMusicList } from "../api/index";
export default {
  name: "OperateBox",
  data() {
    return {
      audioStatus: "",
      src: startendAudio,
      isPlay: false,
      audioElement: null,
      audioName: "",
      activeButton: [0, 1, 0, 0, 0, 0],
      confirmDialogVisible: true,
    };
  },

  props: {
    athleteList: { type: Array, default: () => [] },
  },
  mounted() {
    websocket.initWebSocket();
    window.addEventListener("onmessageWS", this.handleWebsocketMessage);
    this.getList();
  },
  beforeDestroy() {
    window.removeEventListener("onmessageWS", this.handleWebsocketMessage);
    websocket.close();
  },
  methods: {
    handleWebsocketMessage(event) {
      const data = event.detail.data;
      const messageType = data.type;

      switch (messageType) {
        case "gameInfo":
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
          if (data.result) {
            switch (data.result) {
              case "button":
                this.activeButton = data.info;
                if (data.name === "end") {
                  this.playAudio();
                }
                break;
              case "confirm":
                this.confirmDialogVisible = false;
                const confirmMessage = this.$store.state.language == 1 ? "Are you sure you want to confirm the score?" : "确定要确认得分吗？";
                this.$confirm(data.info || confirmMessage, this.$store.state.language == 1 ? "Prompt" : "提示", {
                  confirmButtonText: this.$store.state.language == 1 ? "Confirm" : "确定",
                  cancelButtonText: this.$store.state.language == 1 ? "Cancel" : "取消",
                  type: "warning",
                })
                  .then(() => {
                    const confirmMessage = {
                      type: "start",
                      Compulsory: 1,
                    };
                    const msg = JSON.stringify(confirmMessage);

                    // 检查 websocket 是否可用
                    if (websocket && typeof websocket.sendWebsocket === "function") {
                      websocket.sendWebsocket(msg);
                    } else {
                      console.warn("WebSocket未初始化，无法发送消息");
                      this.$message({
                        message: this.$store.state.language == 1 ? "Connection not established" : "连接未建立",
                        type: "error",
                        duration: 2000,
                      });
                    }
                    return;
                  })
                  .catch(() => {
                    this.confirmDialogVisible = false;
                  });
                break;
              case "success":
                if (data.name === "start") {
                  this.playAudio();
                }
                break;
            }
          }
          break;
        case "add":
          // 修复: 添加 messageConfig 变量定义
          const messageConfigAdd = {
            message: data.info || (this.$store.state.language == 1 ? "Score added successfully" : "分数增加成功"),
            type: "success",
          };
          this.$message(messageConfigAdd);
          break;
        case "minus":
          // 修复: 添加 messageConfig 变量定义
          const messageConfigMinus = {
            message: data.info || (this.$store.state.language == 1 ? "Score reduced successfully" : "分数减少成功"),
            type: "success",
          };
          this.$message(messageConfigMinus);
          break;
      }
    },
    async getList() {
      try {
        let res = await getMusicList();

        // 检查数据结构
        if (res && res.data && res.data.data && Array.isArray(res.data.data)) {
          for (let i = 0; i < res.data.data.length; i++) {
            if (res.data.data[i].status == 1) {
              const filename = res.data.data[i].filename;
              // 从完整路径中提取文件名并去除扩展名
              this.audioName = filename
                ? filename
                    .split("/")
                    .pop()
                    .replace(/\.mp3$/i, "")
                : this.$store.state.language == 1
                ? "No music selected"
                : "未选择音乐";
              break;
            }
          }

          // 如果没有找到状态为1的音乐，显示默认提示
          if (!this.audioName) {
            this.audioName = this.$store.state.language == 1 ? "No music selected" : "未选择音乐";
          }
        } else {
          this.audioName = this.$store.state.language == 1 ? "No music selected" : "未选择音乐";
        }
      } catch (error) {
        console.error("获取音乐列表失败:", error);
        this.audioName = this.$store.state.language == 1 ? "Failed to load music" : "加载音乐失败";
      }
    },
    clickEvent(type, index) {
      if (this.activeButton[index] === 0) {
        return;
      }

      const message = { type };

      if (type === "add" || type === "minus") {
        if (!this.athleteList || this.athleteList.length === 0) {
          this.$message({
            message: this.$store.state.language == 1 ? "No athlete selected" : "未选择运动员",
            type: "error",
            duration: 2000,
          });
          return;
        }
        message.idlist = this.athleteList;
      } else if (type === "start") {
        message.Compulsory = 0;
      }

      const msg = JSON.stringify(message);

      // 检查 websocket 是否可用
      if (websocket && typeof websocket.sendWebsocket === "function") {
        websocket.sendWebsocket(msg);
      } else {
        console.warn("WebSocket未初始化，无法发送消息");
        this.$message({
          message: this.$store.state.language == 1 ? "Connection not established" : "连接未建立",
          type: "error",
          duration: 2000,
        });
      }
    },
    playAudio() {
      if (this.$refs.audioElement) {
        this.$refs.audioElement.play();
        this.isPlay = true;
      }
    },
    pauseAudio() {
      if (this.$refs.audioElement) {
        this.$refs.audioElement.pause();
        this.isPlay = false;
      }
    },
    goTomusic() {
      this.$router.push("/musicSet");
    },
    togglePlay() {},
    onEnded() {
      this.isPlay = false;
      this.confirmDialogVisible = false;
    },
    onTimeUpdate() {},
  },
};
</script>

<style>
.el-message-box {
  background-color: #5132a7;
  border: none;
}
.el-message-box__header {
  background-color: #351f72;
}
.el-message-box__message {
  color: #ffffff;
}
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

/* 确认对话框的中英文支持 */
.el-message-box__title {
  font-size: 18px;
  color: #ffff;
}

.el-message-box__content {
  font-size: 16px;
}
.el-button {
  color: #351f72;
}
.el-button--primary {
  background-color: #351f72 !important;
  font-size: 16px;
  border-color: #e4e4e4 !important;
  color: #ffffff;
}
.el-button:hover {
  color: #351f72;
  border-color: #ffffff;
  background-color: #ffffff;
}
.el-button--primary:hover {
  color: #fff;
  border-color: #ffffff;
  background-color: #ffffff;
}
.el-button--default {
  font-size: 16px;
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
  width: 95%;
  height: 55px;
  margin: auto;
  margin-top: 6px;
  background: url("../assets/PC-icon18.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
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

.audio-name {
  display: inline-block;
  max-width: 90%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}
</style>