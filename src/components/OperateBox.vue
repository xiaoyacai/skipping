<template>
  <div class="operatebox">
    <div class="musicbox">
      <div class="music">
        <div class="mp3box" @click="togglePlay">
          <span v-if="src" class="audio-name">{{ audioName }}</span>
          <audio :src="src" ref="audioElement" @ended="onEnded" @timeupdate="onTimeUpdate" loop></audio>
          <audio ref="startAudioElement">
            <source :src="start" type="audio/mpeg" />
          </audio>
          <audio :src="isConfirm" ref="confirmAudioElement"></audio>
        </div>
        <div class="applybox">
          <i class="el-icon-setting" @click="goTomusic"></i>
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
      <div :class="['smallbox', { gray: activeButton[1] === 0 }]" @click="clickEvent('start', 1)">
        {{
        $store.state.language == 1 ? 'Start' : '开始' }}
      </div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[2] === 0 }]" @click="clickEvent('reset', 2)">
        {{
        $store.state.language == 1 ? 'Reset' : '复位' }}
      </div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[3] === 0 }]" @click="clickEvent('add', 3)">
        {{ $store.state.language
        == 1 ? 'Add' : '加' }}
      </div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[4] === 0 }]" @click="clickEvent('minus', 4)">
        {{
        $store.state.language == 1 ? 'Subtract' : '减' }}
      </div>
    </div>
    <div class="box">
      <div :class="['smallbox', { gray: activeButton[5] === 0 }]" @click="clickEvent('confirm', 5)">
        {{
        $store.state.language == 1 ? 'Confirm' : '确认得分' }}
      </div>
    </div>
  </div>
</template>

<script>
import websocket from "../utils/websocket";
import mp3 from "../assets/video/startend.MP3";
import { getMusicList } from "../api/index";

export default {
  name: "OperateBox",
  data() {
    return {
      start: mp3,
      // 使用正确的相对路径
      isConfirm: "./audio/confirm.mp3",
      audioStatus: "",
      src: "",
      isPlay: false,
      audioElement: null,
      audioName: "",
      activeButton: [0, 1, 0, 0, 0, 0],
      confirmDialogVisible: true,
      restList: [],
      // 添加防止重复播放的标志
      isPlayingCountdown: false,
    };
  },

  props: {
    athleteList: { type: Array, default: () => [] },
  },
  mounted() {
    // 确保只添加一次事件监听器
    window.removeEventListener("onmessageWS", this.handleWebsocketMessage);
    window.addEventListener("onmessageWS", this.handleWebsocketMessage);
    websocket.initWebSocket();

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

          // 如果data.data存在且为数组，提取所有groups_id并发送给后端
          if (data.data && Array.isArray(data.data) && data.data.length > 0) {
            // 提取所有groups_id
            const groupsIdList = data.data.map(item => item.groups_id).filter(id => id !== undefined);
            this.restList = groupsIdList;
          }

          break;
        case "result":
          if (data.name === "countdown_sound") {
            // 防止重复播放
            if (this.isPlayingCountdown) {
              //console.log("倒计时音频正在播放中，跳过重复播放请求");
              return;
            }

            // 设置播放标志
            this.isPlayingCountdown = true;

            // 定义支持的倒计时音频ID及其对应的中英文文件名
            const soundMap = {
              10: { cn: "10", en: "ten" },
              20: { cn: "20", en: "twenty" },
              30: { cn: "30", en: "thirty" },
              40: { cn: "40", en: "forty" },
              50: { cn: "50", en: "fifty" },
              60: { cn: "60", en: "sixty" },
            };

            // 检查 soundid 是否在支持的范围内
            if (soundMap[data.soundid]) {
              // 根据语言环境选择对应的音频文件名
              const language = this.$store.state.language == 1 ? "en" : "cn";
              const fileName = soundMap[data.soundid][language];

              // 在Electron环境中使用正确的相对路径
              const audioPath = `./audio/${fileName}.mp3`;

              // 创建新的 Audio 实例并播放对应语言的音频
              const countdownAudio = new Audio(audioPath);

              // 添加加载和播放事件监听
              countdownAudio.addEventListener("loadstart", () => {
                //console.log("开始加载倒计时音频:", audioPath, "当前语言:", language);
              });

              countdownAudio.addEventListener("loadeddata", () => {
                //console.log("倒计时音频加载完成:", audioPath);
              });

              countdownAudio.addEventListener("error", e => {
                console.error("倒计时音频加载错误:", audioPath, e);
                // 播放完成后重置标志
                this.isPlayingCountdown = false;
              });

              // 音频播放完成后重置标志
              countdownAudio.addEventListener("ended", () => {
                //console.log("倒计时音频播放完成:", audioPath);
                this.isPlayingCountdown = false;
              });

              countdownAudio
                .play()
                .then(() => {
                  //console.log("成功播放倒计时音频:", audioPath);
                })
                .catch(error => {
                  console.error(`播放倒计时音频失败 (${audioPath}):`, error);
                  this.isPlayingCountdown = false; // 出错时也重置标志

                  // 尝试备用路径
                  const fallbackPath = `/audio/${fileName}.mp3`;
                  const fallbackAudio = new Audio(fallbackPath);
                  //console.log("尝试备用路径:", fallbackPath);

                  // 备用音频播放完成后也重置标志
                  fallbackAudio.addEventListener("ended", () => {
                    //console.log("备用倒计时音频播放完成:", fallbackPath);
                    this.isPlayingCountdown = false;
                  });

                  fallbackAudio.addEventListener("error", () => {
                    console.error("备用倒计时音频播放错误:", fallbackPath);
                    this.isPlayingCountdown = false;
                  });

                  fallbackAudio
                    .play()
                    .then(() => {
                      //console.log("成功播放倒计时音频(备用路径):", fallbackPath);
                    })
                    .catch(fallbackError => {
                      console.error(`备用路径播放倒计时音频也失败 (${fallbackPath}):`, fallbackError);
                      this.isPlayingCountdown = false;
                    });
                });
            } else {
              console.warn("不支持的soundid:", data.soundid);
              this.isPlayingCountdown = false; // 重置标志
            }
          }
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
                // 确保 data.info 是一个有效的数组，否则使用默认值
                if (Array.isArray(data.info) && data.info.length === 6) {
                  this.activeButton = data.info;
                } else {
                  // 如果 data.info 无效或不是期望的数组，保持默认状态
                  console.warn("Received invalid data.info for button result:", data.info);
                }
                if (data.name === "end") {
                  // 停止主音频
                  if (this.$refs.audioElement && this.isPlay) {
                    this.$refs.audioElement.pause();
                    this.$refs.audioElement.currentTime = 0; // 重置到开头
                    this.isPlay = false;
                  }
                  // 播放开始音频
                  this.$refs.startAudioElement.play();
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
                      idlist: this.athleteList,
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
                  this.playStartAudio();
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

        if (res && res.data && res.data.data && Array.isArray(res.data.data)) {
          for (let i = 0; i < res.data.data.length; i++) {
            if (res.data.data[i].status == 1) {
              this.src = res.data.url + res.data.data[i].filename;
              // ////console.log(this.src, "音频地址");
              break;
            }
          }

          // 移动音频名称处理逻辑到这里
          if (res.data.data && res.data.data.length > 0) {
            const activeMusic = res.data.data.find(item => item.status == 1);
            if (activeMusic) {
              const filename = activeMusic.filename;
              this.audioName = filename
                ? filename
                    .split("/")
                    .pop()
                    .replace(/\.mp3$/i, "")
                : this.$store.state.language == 1
                ? "No music selected"
                : "未选择音乐";
            }
          }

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

    // 修改playStartAudio方法
    async playStartAudio() {
      if (this.$refs.startAudioElement && this.$refs.audioElement) {
        // 如果主音频正在播放，则停止它
        if (this.isPlay) {
          this.$refs.audioElement.pause();
          this.$refs.audioElement.currentTime = 0; // 重置到开头
          this.isPlay = false;
        }

        try {
          // 播放开始音频
          await this.$refs.startAudioElement.play();

          // 监听开始音频播放结束事件
          const onEnded = () => {
            // 播放结束后，继续播放主音频
            this.$refs.audioElement.play().catch(error => {
              ////console.log("播放主音频失败:", error);
            });
            this.isPlay = true; // 更新播放状态
            // 清理事件监听器
            this.$refs.startAudioElement.removeEventListener("ended", onEnded);
          };

          // 添加播放结束事件监听器
          this.$refs.startAudioElement.addEventListener("ended", onEnded);
        } catch (error) {
          console.error("播放开始音频失败:", error);
        }
      }
    },
    async playConfirmAudio() {
      if (!this.$refs.confirmAudioElement) {
        console.error("确认音频元素未找到");
        return;
      }

      const audio = this.$refs.confirmAudioElement;

      await audio.play();
    },

    clickEvent(type, index) {
      if (this.activeButton[index] === 0) {
        return;
      }

      // 先声明message对象
      const message = { type };

      // 特殊处理：点击复位按钮时停止音频（而不是暂停）
      if (type === "reset") {
        if (this.$refs.audioElement && this.isPlay) {
          this.$refs.audioElement.pause();
          this.$refs.audioElement.currentTime = 0; // 重置到开头
          this.isPlay = false;
        }

        //发送restList数组给后端;
        if (this.restList && this.restList.length > 0) {
          message.idlist = this.restList;
        }
      }

      // 特殊处理：点击确认按钮时播放确认音频
      if (type === "confirm") {
        this.playConfirmAudio();
      }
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
        if (!this.athleteList || this.athleteList.length === 0) {
          this.$message({
            message: this.$store.state.language == 1 ? "No athlete selected" : "未选择运动员",
            type: "error",
            duration: 2000,
          });
          return;
        } else {
          message.Compulsory = 0;
          message.idlist = this.athleteList;
        }
      }
      if (type === "nextgroup") {
        setTimeout(() => {
          this.$emit("next-group");
        }, 1000);
        // 调用父组件的方法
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
    async playAudio() {
      if (this.$refs.audioElement) {
        try {
          // 检查音频是否可以播放
          if (this.$refs.audioElement.networkState === 3) {
            this.$message({
              message: this.$store.state.language == 1 ? "Audio source not found" : "未找到音频源",
              type: "error",
              duration: 3000,
            });
            return;
          }

          // 检查音频是否正在加载
          if (this.$refs.audioElement.readyState < 2) {
            // 提示用户音频正在加载
            this.$message({
              message: this.$store.state.language == 1 ? "Audio is loading..." : "音频正在加载中...",
              type: "warning",
              duration: 2000,
            });

            // 等待音频加载完成
            await new Promise((resolve, reject) => {
              const checkReady = () => {
                if (this.$refs.audioElement.readyState >= 2) {
                  resolve();
                } else if (this.$refs.audioElement.error) {
                  reject(new Error("加载失败"));
                } else {
                  setTimeout(checkReady, 100);
                }
              };
              checkReady();

              // 设置超时机制
              setTimeout(() => {
                reject(new Error(this.$store.state.language == 1 ? "Load timeout" : "加载超时"));
              }, 5000);
            });
          }

          await this.$refs.audioElement.play();
          this.isPlay = true;
        } catch (error) {
          this.isPlay = false;
          this.$message({
            message: this.$store.state.language == 1 ? `Failed to play audio: ${error.message}` : `音频播放失败: ${error.message}`,
            type: "error",
            duration: 3000,
          });
        }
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
    async togglePlay() {
      if (this.$refs.audioElement) {
        if (this.isPlay) {
          this.$refs.audioElement.pause();
          this.isPlay = false;
        } else {
          try {
            await this.$refs.audioElement.play();
            this.isPlay = true;
          } catch (error) {
            ////console.log("Failed to play audio:", error);
            this.isPlay = false;
          }
        }
      }
    },

    onEnded() {
      this.isPlay = false;

      this.confirmDialogVisible = false;
      // 重置音频进度到开始
      if (this.$refs.audioElement) {
        this.$refs.audioElement.currentTime = 0;
      }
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
  width: 75%;
  height: 52px;
  line-height: 55px;
  color: white;
  text-align: center;
  cursor: pointer;
}

.applybox {
  cursor: pointer;
  padding: 0 10px 0 0;
  width: 25%;
  height: 40px;
  margin: auto 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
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