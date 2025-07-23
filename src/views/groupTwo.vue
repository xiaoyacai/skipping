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
          <el-switch
            v-model="voicevalue"
            active-color="#13ce66"
            inactive-color="#ff4949"
          >
          </el-switch>
        </div>
      </div>
      <!-- 内容 -->
      <div class="contentbox">
        <!-- <div class="timebox">
        <div class="time">00:00:00</div>
      </div> -->
        <div class="content">
          <div class="timebox">
            <div class="time">00:00:00</div>
          </div>
          <div class="matchbox1">
            <div class="markbox"></div>
            <div class="right1">
              <div class="topbox1">
                <div>
                  <div class="signbox">1</div>
                  <div class="tipsbox1" v-if="group1.status == 1"></div>
                  <div class="tipsbox2" v-else></div>
                </div>
                <div>
                  <div class="numbox">1000</div>
                </div>
              </div>
              <div class="groupbox">
                <div
                  class="box"
                  v-for="(item, index) in group1.player"
                  :key="index"
                  :class="
                    index == 0 || index == 1 || index == 4 || index == 5
                      ? 'singleplayer'
                      : ''
                  "
                >
                  <div
                    class="group"
                    @click="select1(item)"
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
                    v-model="checked1"
                    @change="changeCheck1"
                  ></el-checkbox>
                </div>
              </div>
            </div>
          </div>
          <div class="vsbox">
            <div class="tipbox"></div>
          </div>
          <div class="matchbox2">
            <div class="right2">
              <div class="topbox2">
                  <div>
                    <div class="numbox1">120</div>
                  </div>
                  <div>
                    <div class="signbox">2</div>
                    <div class="tipsbox1" v-if="group2.status == 1"></div>
                    <div class="tipsbox2" v-else></div>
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
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 按钮操作 -->
      <div class="operatebox">
      <div class="musicbox">
        <div class="musicbox">
          <div class="music">
            <div class="mp3box">
              <span v-if="src != ''"> {{ this.filename }} </span>
              <audio
                id="myAudio"
                ref="audioPlayer"
                :style="audioStyle"
                @ended="audioEnded"
                @timeupdate="onTimeUpdate"
                v-if="src != ''"
              >
                <source :src="src" type="audio/mpeg" />
                <!-- <source src="../assets/video/Call.mp3" type="audio/mpeg" /> -->
              </audio>
              <!-- <audio controls :style="audioStyle">
              <source src="../assets/video/Call your ..._lan.mp3" type="audio/mpeg" />
            </audio> -->
            </div>
            <div class="applybox">
              <i
                v-if="isPlay"
                class="el-icon-video-pause"
                @click="pauseAudio"
              ></i>
              <i v-else class="el-icon-video-play" @click="playAudio"></i>
            </div>
            <div class="applybox">
              <i class="el-icon-setting" @click="goTomusic"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="opbox">
        <div class="smallbox">{{$store.state.language == 1?'Next':'下一组'}}</div>
      </div>
      <div class="opbox">
        <div class="smallbox">{{$store.state.language == 1?'Start':'开始'}}</div>
      </div>
      <div class="opbox"><div class="smallbox" @click="ResetEvent">{{$store.state.language == 1?'Reset':'复位'}}</div></div>
      <div class="opbox"><div class="smallbox">{{$store.state.language == 1?'Add':'加'}}</div></div>
      <div class="opbox"><div class="smallbox">{{$store.state.language == 1?'Subtract':'减'}}</div></div>
      <div class="opbox">
        <div class="smallbox" @click="confirmEvent">{{$store.state.language == 1?'Confirm':'确认得分'}}</div>
      </div>
      <div class="connectbox">
        <div class="box1">
          <div class="smallbox1">{{$store.state.language == 1?'Again':'重跳'}}</div>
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
  import { getMusicList } from '../api/index'
export default {
  data() {
    return {
      voicevalue: true,
      // 第一个
      group1: {
        id: 1,
        name: "队伍1",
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
        name: "队伍2",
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
      startFlag: true,
      gametime: "",
      groupname: "",
      button_name: "开始",
      type: 0,
      errorInfo: "",
      Competition_status: "",

    };
  },
  mounted() {
    this.getList();
  },
  methods: {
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
     ResetEvent(){
      this.$refs.resetAudio.play();
    },
    // 确认得分
    confirmEvent(){
      this.$refs.confirmAudio.play();
    },
 // 进入表格
 goExcel(){
      this.$router.push("/competeGrouptwo");
    },
    // 进入设置
    goInstall(){
      this.$router.push("/install");
    },
    // 获取音乐
    async getList() {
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
      console.log(123);
      this.$router.push("/musicSet");
    },
  },
};
</script>
  
  <style scoped>
/* 定义开启状态时的边框颜色 */
::v-deep .el-switch__core:not(.is-checked) {
  border: 1px solid black !important; /* 关闭状态边框颜色 */
}

/* 定义关闭状态时的边框颜色 */
.el-switch__core.is-checked {
  border: 1px solid black !important; /* 开启状态边框颜色 */
}
</style>
  <style lang="scss" scoped>
@import '../style/common.scss';
// .main {
//   width: 100%;
//   height: 100%;
//   overflow-y: hidden;
//   background: url("../assets/PC-beijing.png");
//   background-repeat: no-repeat;
//   background-size: 100% 100%;
//   font-size: 20px;
//   // position: relative;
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
  // height: 70%;
  // background-color: rgb(11, 197, 11);
  // margin: 0 auto;
  //   display: flex;
  //   justify-content: space-between;
  // margin-top: 50px;
  // position: relative;
  // padding: 50px;
  // box-sizing: border-box;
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
  // width: 500px;
  // height: 560px;
  width: 620px;
  height: 560px;
  // border: 1px solid #999;
  // display: flex;
  // flex-direction: column;
  display: flex;
  background: url("../assets/PC-icon26.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: #ff512f;
  box-sizing: border-box;
  position: relative;
}
.markbox{
  position: absolute;
  top:-160px;
  left:0px;
  width:520px;
  // width:100%;
  height:180px;
  background: url("../assets/PC-icon32.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.matchbox2 {
  // width: 500px;
  // height: 560px;
  width: 620px;
  height: 560px;
  // border: 1px solid #999;
  // display: flex;
  // flex-direction: column;
  display: flex;
  background: url("../assets/PC-icon27.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  box-sizing: border-box;
 
}
.right1 {
  width: 90%;
  // height: 100%;
  display: flex;
  flex-direction: column;
}
.right2{
  width: 90%;
  margin-left: auto;
  margin-right: 0;
  display: flex;
  flex-direction: column;
}
.topbox1 {
  width: 100%;
  height: 230px;
 
  display: flex;
  margin: 20px 0 0 20px;
  //   justify-content: space-between;
  // background-color: aqua;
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
.numbox {
  display: flex;
  //   justify-content: center;
  //   align-items: center;
  -webkit-text-stroke: 2px rgb(247, 93, 3);
  text-stroke: 2px rgb(247, 93, 3);
  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  // background-image:-webkit-linear-gradient(bottom,rgb(240,233,31), rgb(235,175,30),rgb(228,210,41)); 
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 100px;
  // font-weight: bold;
  font-weight: 900;
  line-height: 220px;
  margin-left: 50px;
  font-family: Arial, Helvetica, sans-serif;
}
.numbox1 {
  display: flex;
  //   justify-content: center;
  //   align-items: center;
  -webkit-text-stroke: 2px rgb(247, 93, 3);
  text-stroke: 2px rgb(247, 93, 3);
  /* 其他样式 */
  background: linear-gradient(to bottom, rgb(238, 229, 28), rgb(230, 173, 30));
  // background-image:-webkit-linear-gradient(bottom,rgb(240,233,31), rgb(235,175,30),rgb(228,210,41)); 
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 100px;
  font-weight: 900;
  line-height: 220px;
  margin-right: 50px;
  font-family: Arial, Helvetica, sans-serif;
}
.topbox2 {
  width: 100%;
  height: 230px;
  display: flex;
  justify-content: flex-end;
  margin: 20px 0px 0px 0px;
  box-sizing: border-box;
  padding-right: 20px;
}

.mirrorbox {
  display: flex;
 // background-color: #ff512f;
  // float: right;
  width: 100%;
  height: 220px;
  justify-content: flex-end;
  margin: 0 40px 0 0;
 
}
.vsbox {
  flex: 1;
  height: 560px;
  text-align: center;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
}
.groupbox {
  //flex: 1;
  height: 200px;
  //width: 100%;
  width: 88%;
  margin: 0 auto;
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
  width: 220px;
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
  background-color: rgba(85,47,72,0.6);
}
.activePlayer {
  border: 1px solid #fff;
}

.bottombox {
  //  flex: 1;
  display: flex;
  width: 70%;
  margin: 0 auto;
  height: 70px;
  line-height: 70px;
  display: flex;
  justify-content: space-between;
  // background-color: #ff512f;
  //   height: 60px;
  //   line-height: 60px;
}
.operatebox {
  width: 100%;
  // position: absolute;
  // left: 0;
  // bottom: 10px;
  box-sizing: border-box;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  // background-color: aqua;
}
.tipbox {
  width: 40px;
  text-align: center;
  height: 40px;
  line-height: 40px;
}

.text {
  -webkit-text-stroke: 1px black;
  text-stroke: 1px black;

  /* 其他样式 */
  background: linear-gradient(to right, #ff512f, #6e0434);
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 40px;
  font-weight: bold;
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
.applybox{
  width:30px;
  height: 40px;
 // background-color: aqua;
  margin: auto 0;
  margin-left: 10px;
  .el-icon-video-pause{
    font-size: 30px;
    color: white;
  }
  .el-icon-video-play{
    font-size: 30px;
    color: white;
    margin-top: 3px;
  }
  .el-icon-setting{
    font-size: 30px;
    color: white;
    margin-top: 3px;
  }
}
.opbox {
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
  margin-top: 8px;
  text-align: center;
  color: white;
  font-weight: bold;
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