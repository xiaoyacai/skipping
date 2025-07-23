<template>
  <div class="main">
    <div class="mainbox">
      <div class="logbox"></div>
      <div class="teambox1">组号</div>
      <div class="titlebox">
        <div class="headbox">厨王争霸赛</div>
      </div>
      <div class="teambox2">小组名称</div>
      <div class="listbox">
        <div class="list1" @click="goExcel"></div>
        <div class="list2" @click="goInstall"></div>
      </div>
      <div class="setbox">
        <div>
          <span v-if="$store.state.language == 1">Voice Announcements</span>
          <span v-if="$store.state.language != 1">语音播报</span>
          <el-switch v-model="voicevalue" active-color="#13ce66" inactive-color="#ff4949"> </el-switch>
        </div>
        <div></div>
      </div>
      <!-- 内容 -->
      <div class="contentbox">
        <div class="content">
          <div class="timebox">
            <div class="time">00:00:00</div>
          </div>
          <div class="matchbox1">
            <div class="right">
              <div class="topbox">
                <div>
                  <div class="signbox">1</div>
                  <div class="tipsbox1" v-if="group1.status == 1"></div>
                  <div class="tipsbox2" v-else></div>
                </div>
              </div>
              <div class="num">
                <div class="numbox">2</div>
                <div class="tipsbox">消耗卡路里数值</div>
              </div>
              <div class="bottombox">
                <el-checkbox v-model="checked1" @change="changeCheck1"></el-checkbox>
                <!-- <marquee v-else class="marqueebox1" behavior="scroll" direction="left" scrollamount="4" width="200px">{{ group1.name.length > 6 ? group1.name + " " + group1.name : group1.name }}</marquee> -->
                <marquee class="marqueebox1" behavior="scroll" direction="left" scrollamount="4" width="200px">{{ group1.name }}</marquee>
                <div>
                  <!-- <el-checkbox v-model="checked1" @change="changeCheck1"></el-checkbox> -->
                </div>
              </div>
            </div>
            <div class="left">张三</div>
          </div>
          <div class="vsbox">
            <div class="tipbox"></div>
          </div>
          <div class="matchbox2">
            <div class="left1">张三</div>
            <div class="right">
              <div class="topbox1">
                <div class="mark">
                  <div class="signbox">1</div>
                  <div class="tipsbox1" v-if="group2.status == 1"></div>
                  <div class="tipsbox2" v-else></div>
                </div>
              </div>
              <div class="num1">
                <div class="numbox">2</div>
                <div class="tipsbox">消耗卡路里数值</div>
              </div>
              <div class="bottombox">
                <marquee class="marqueebox2" behavior="scroll" direction="left" scrollamount="4" width="200px">{{ group2.name }}</marquee>  
                <div>

                  <el-checkbox v-model="checked1" @change="changeCheck1"></el-checkbox>
                </div>
              </div>
            </div>
            <!-- <div class="topbox">
            <div class="mirrorbox">
              <div> 
                <div class="numbox1">120</div>
              </div>
              <div>
                <div class="signbox">2</div>
                <div class="tipsbox1" v-if="group2.status == 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
            </div>
          </div>
          <div class="groupbox">
            <div
              class="box"
              v-for="(item, index) in group2.player"
              :key="index"
              :class="
                index == 0 || index == 1 || index == 4 || index == 5
                  ? 'singleplayer'
                  : ''
              "
            >
              <div
                class="group"
                @click="select2(item)"
                :class="item.selected ? 'activePlayer' : ''"
              >
                <div class="player">{{ item.name }}</div>
                <div class="player">{{ item.name }}</div>
              </div>
            </div>
          </div>
          <div class="bottombox">
            <div>队伍名称</div>
            <div>
              <el-checkbox
                v-model="checked2"
                @change="changeCheck2"
              ></el-checkbox>
            </div>
          </div> -->
          </div>
        </div>
      </div>
      <!-- 按钮操作 -->
      <div class="operatebox">
        <div class="musicbox">
          <div class="music">
            <div class="mp3box">
              <span v-if="src != ''"> {{ this.filename }} </span>
              <audio id="myAudio" ref="audioPlayer" :style="audioStyle" @ended="audioEnded" @timeupdate="onTimeUpdate" v-if="src != ''">
                <source :src="src" type="audio/mpeg" />
              </audio>
            </div>
            <div class="applybox">
              <i v-if="isPlay" class="el-icon-video-pause" @click="pauseAudio"></i>
              <i v-else class="el-icon-video-play" @click="playAudio"></i>
            </div>
            <div class="applybox">
              <i class="el-icon-setting" @click="goTomusic"></i>
            </div>
          </div>
        </div>
        <div class="box">
          <div class="smallbox">{{ $store.state.language == 1 ? "Next" : "下一组" }}</div>
        </div>
        <div class="box">
          <div class="smallbox">{{ $store.state.language == 1 ? "Start" : "开始" }}</div>
        </div>
        <div class="box">
          <div class="smallbox" @click="ResetEvent">{{ $store.state.language == 1 ? "Reset" : "复位" }}</div>
        </div>
        <div class="box">
          <div class="smallbox">{{ $store.state.language == 1 ? "Add" : "加" }}</div>
        </div>
        <div class="box">
          <div class="smallbox">{{ $store.state.language == 1 ? "Subtract" : "减" }}</div>
        </div>
        <div class="box">
          <div class="smallbox" @click="confirmEvent">{{ $store.state.language == 1 ? "Confirm" : "确认得分" }}</div>
        </div>
        <div class="connectbox">
          <div class="box1">
            <div class="smallbox1">{{ $store.state.language == 1 ? "Again" : "重跳" }}</div>
          </div>
          <div class="specialbox"></div>
        </div>
      </div>
      <!-- 确认得分音效 confirm -->
      <audio ref="confirmAudio" src="../assets/video/确认得分.mp3"></audio>

      <!-- 复位音效 reset -->
      <audio ref="resetAudio" src="../assets/video/复位.mp3"></audio>
    </div>
  </div>
</template>

<script>
import { getMusicList } from "../api/index";
export default {
  data() {
    return {
      voicevalue: true,
      // 第一个
      group1: {
        id: 1,
        name: "广州市逗你运动跳绳俱乐部",
        player: [
          {
            id: 101,
            name: "选手1",
            selected: false,
          },
          {
            id: 102,
            name: "选手1",
            selected: false,
          },
          {
            id: 103,
            name: "选手1",
            selected: false,
          },
          {
            id: 104,
            name: "选手1",
            selected: false,
          },
          {
            id: 105,
            name: "选手1",
            selected: false,
          },
          {
            id: 106,
            name: "选手1",
            selected: false,
          },
        ],
        status: 1,
      },
      checked1: false,
      // 第二个
      group2: {
        id: 2,
        name: "广东省东莞",
        player: [
          {
            id: 201,
            name: "选手1",
            selected: false,
          },
          {
            id: 202,
            name: "选手1",
            selected: false,
          },
          {
            id: 203,
            name: "选手1",
            selected: false,
          },
          {
            id: 204,
            name: "选手1",
            selected: false,
          },
          {
            id: 205,
            name: "选手1",
            selected: false,
          },
          {
            id: 206,
            name: "选手1",
            selected: false,
          },
        ],
        status: 0,
      },
      checked2: false,
      selectList1: [],
      selectList2: [],
      audioStyle: {
        width: "100%", // 宽度
        height: "45px", // 高度
        backgroundColor: "transparent", // 背景颜色
        border: "none", // 边框
        borderRadius: "5px", // 边框圆角
        padding: "5px", // 内边距
        boxSizing: "border-box", // 盒模型
        cursor: "pointer", // 鼠标样式
      },
      src: "",
      filename: "",
      isPlay: false,
    };
  },
  mounted() {
    this.getMusic();
  },
  methods: {
    
    // 获取音乐
    async getMusic() {
      let res = await getMusicList();
      console.log(res, "------");
      for (let i = 0; i < res.data.data.length; i++) {
        if (res.data.data[i].status == 1) {
          this.filename = res.data.data[i].filename.slice(17);
          this.src = res.data.url + res.data.data[i].filename;
          console.log(this.src);
          break;
        }
      }
    },
    // 音频播放完毕
    audioEnded() {
      console.log("音频播放完毕");
      this.isPlay = false;
    },
    onTimeUpdate(event) {
      //  console.log(event.target.paused,'-------')
      const audio = event.target;
      if (!audio.paused && audio.ended) {
        // 当音频播放结束时，确保触发ended事件
        this.audioEnded();
      }
    },
    // 播放音频
    playAudio() {
      this.$refs.audioPlayer.play();
      this.isPlay = true;
      console.log("开始播放");
    },
    // 暂停播放
    pauseAudio() {
      this.$refs.audioPlayer.pause();
      this.isPlay = false;
      console.log("暂停播放");
    },
    // 音乐设置
    goTomusic() {
      this.$router.push("/musicSet");
    },
    select1(item) {
      //   console.log(item, "----------");
      // 循环找到点击的
      for (let i = 0; i < this.group1.player.length; i++) {
        if (this.group1.player[i].id == item.id) {
          if (item.selected == true) {
            // 如果是已选择的
            this.group1.player[i].selected = !this.group1.player[i].selected;
            var index = this.selectList1.indexOf(item.id);
            if (index !== -1) {
              this.selectList1.splice(index, 1);
            }
          } else {
            // 未选择
            this.group1.player[i].selected = !this.group1.player[i].selected;
            this.selectList1.push(item.id);
          }
        }
      }
      console.log(this.selectList1, "选择单个成员----");
    },
    select2(item) {
      //   console.log(item, "----------");
      // 循环找到点击的
      for (let i = 0; i < this.group2.player.length; i++) {
        if (this.group2.player[i].id == item.id) {
          if (item.selected == true) {
            // 如果是已选择的
            this.group2.player[i].selected = !this.group2.player[i].selected;
            var index = this.selectList2.indexOf(item.id);
            if (index !== -1) {
              this.selectList2.splice(index, 1);
            }
          } else {
            // 未选择
            this.group2.player[i].selected = !this.group2.player[i].selected;
            this.selectList2.push(item.id);
          }
        }
      }
      console.log(this.selectList2, "选择单个成员----");
    },
    changeCheck1(val) {},
    changeCheck2(val) {},
    // 复位事件
    ResetEvent() {
      this.$refs.resetAudio.play();
    },
    // 确认得分
    confirmEvent() {
      this.$refs.confirmAudio.play();
    },
    // 进入表格
    goExcel() {
      this.$router.replace("/competeTeamtwo");
    },
    // 进入设置
    goInstall() {
      this.$router.replace("/install");
    },
  },
};
</script>

<style scoped>
/* 定义开启状态时的边框颜色 */
::v-deep .el-switch__core:not(.is-checked) {
  border: 1px solid black !important;
  /* 关闭状态边框颜色 */
}

/* 定义关闭状态时的边框颜色 */
.el-switch__core.is-checked {
  border: 1px solid black !important;
  /* 开启状态边框颜色 */
}
</style>
<style lang="scss" scoped>
@import "../style/common.scss";

.scrolling-container {
  width: 300px;
  overflow: hidden;
  position: relative;
  // background: #f5f5f5;
  border-radius: 8px;
}

.scrolling-content {
  display: inline-flex;
  animation: scrollLoop 2s linear infinite;
  min-width: 200%;
  /* 确保双倍内容宽度 */
}

.scrolling-content span {
  white-space: nowrap;
  padding: 8px 20px;
  font-size: 1.2em;
  color: #2d7af7;
  flex-shrink: 0;
}

@keyframes scrollLoop {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-50%);
  }
}

/* 响应式适配 */
@media (prefers-reduced-motion: reduce) {
  .scrolling-content {
    animation: none;
  }
}

.marqueebox1 {
  //width:600px;
  margin-left: 20px;
}

.marqueebox2 {
  // width:620px;
  margin-right: 20px;
}

// .main {
//   width: 100%;
//   height: 100%;
//   overflow-y: hidden;
//   background: url("../assets/PC-beijing.png");
//   background-repeat: no-repeat;
//   background-size: 100% 100%;
//   font-size: 20px;
// }

// .mainbox {
//   width: 100%;
//   height: 100%;
//   font-size: 20px;
//   color: white;
//   overflow-y: auto;
//   position: relative;
// }

// .titlebox {
//   width: 100%;
//   height: 120px;
//   display: flex;
//   // justify-content: space-between;
//   box-sizing: border-box;
//   padding: 0 40px;
//   background: url("../assets/installTitle.png");
//   background-repeat: no-repeat;
//   background-size: 100% 100%;
// }

// .logbox {
//   width: 220px;
//   height: 60px;
//   display: flex;
//   float: right;
//   position: absolute;
//   top: 20px;
//   left: 20px;
//   background: url("../assets/PC-logo.png");
//   background-repeat: no-repeat;
//   background-size: 100% 100%;
// }

// .teambox1 {
//   width: 220px;
//   height: 60px;
//   line-height: 70px;

//   position: absolute;
//   top: 20px;
//   left: 280px;
//   color: white;
//   font-size: 24px;
//   text-align: center;
//   font-weight: bold;
// }

// .teambox2 {
//   width: 220px;
//   height: 60px;
//   line-height: 70px;
//   position: absolute;
//   top: 20px;
//   right: 280px;
//   color: white;
//   font-size: 24px;
//   text-align: center;
//   font-weight: bold;
// }

// .headbox {
//   width: 630px;
//   height: 70px;
//   // background: url("../assets/PC-headIcon.png");
//   background-repeat: no-repeat;
//   background-size: 100% 100%;
//   // background-color: aqua;
//   margin: 0 auto;
//   margin-top: 20px;
//   -webkit-text-stroke: 1px rgb(222,222,222);
//   text-stroke: 1px rgb(222,222,222);

//   /* 其他样式 */
//   background: linear-gradient(to bottom, rgb(235,234,234), rgb(169,164,173));
//   color: transparent;
//   -webkit-background-clip: text;
//   font-size: 54px;
//   font-weight: bold;
//   text-align: center;
//   font-style: italic;


// }

.listbox {
  width: 160px;
  height: 55px;
  // background-color: aqua;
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
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon4.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list2 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon6.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list2:hover {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon5.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.setbox {
  width: 100%;
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 0 40px;
}

.contentbox {
  width: 88%;
  // height: 560px;
  // height: 65%;
  // height: 580px;
  margin: 0 auto;
  background: url("../assets/PC-icon11.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  //   display: flex;
  //   justify-content: space-between;
  margin-top: 90px;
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
  width: 40%;
  height: 100px;
  line-height: 100px;
  margin: 0 auto;
  text-align: center;
  background: url("../assets/timeIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.matchbox1 {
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
  background-color: rgb(0, 219, 239);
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

.num {
  width: 80%;
  margin: auto 0;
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
  font-size: 110px;
  font-weight: bold;
  text-align: center;
  // line-height: 220px;
  margin-left: 110px;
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

.mirrorbox {
  display: flex;
  //   background-color: #ff512f;
  // float: right;
  width: 100%;
  height: 220px;
  justify-content: flex-end;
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

.groupbox {
  flex: 1;
  width: 100%;
  //   height: 300px;
  // background-color: aqua;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding-bottom: 30px;
  box-sizing: border-box;
  border-bottom: 3px solid #999;
}

.box {
  width: 240px;
  // height: 30%;
  height: 50px;
  //   margin-top: 15px;
}

.group {
  width: 100%;
  height: 50px;
  //  height: 30%;
  line-height: 50px;
  padding: 0 10px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
}

.player {
  height: 100%;
}

.singleplayer {
  background-color: rgb(68, 44, 130);
}

.activePlayer {
  border: 1px solid #fff;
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

.operatebox {
  width: 100%;
  // position: absolute;
  // left: 0;
  // bottom: 15px;
  box-sizing: border-box;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  // background-color: aqua;
  margin-top: 40px;
}

.musicbox {
  width: 300px;
  height: 65px;
  // background-color: aqua;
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
  width: 180px;
  height: 52px;
  line-height: 55px;
  color: white;
  text-align: center;
}

.applybox {
  width: 30px;
  height: 40px;
  // background-color: aqua;
  margin: auto 0;
  margin-left: 10px;

  .el-icon-video-pause {
    font-size: 30px;
    color: white;
  }

  .el-icon-video-play {
    font-size: 30px;
    color: white;
  }

  .el-icon-setting {
    font-size: 30px;
    color: white;
  }
}

.box {
  width: 200px;
  height: 65px;
  //background-color: aqua;
  background: url("../assets/PC-icon12.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  box-sizing: border-box;
  // display: flex;
  // justify-items: center;
  // align-content: center;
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
  // background-color: aqua;
  display: flex;
}

.box1 {
  width: 220px;
  height: 65px;
  background: url("../assets/PC-icon14.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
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