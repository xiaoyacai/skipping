<template>
  <div class="main">
    <div class="mainbox">
      <div class="logbox"></div>
      <div class="teambox1">组号</div>
      <div class="titlebox">
        <div class="headbox"></div>
      </div>
      <div class="teambox2">{{ groupname }}</div>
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
      <div class="contentbox">
        <el-checkbox-group
          v-model="checkList"
          @change="handleCheckedCitiesChange"
        >
          <div class="matchbox" v-for="(item, index) in matchList" :key="index">
            <div class="timebox">{{ item.jump_time }}</div>
            <div class="substancebox">
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.online == 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
              <div class="rankingbox">
                <div class="ranking1"></div>
              </div>
              <div class="viewbox">
                <!-- <div class="depletebox"></div> -->
                <div class="numbox">{{ item.jump_times }}</div>
                <div class="namebox">{{ item.user_name }}</div>
                <div class="imgbox">
                  <!-- 小人图片 -->
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 0 && item.jump_status == 0) ||
                      (index == 4 && item.jump_status == 0)
                    "
                    src="../assets/staticChild1.png"
                  />
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 1 && item.jump_status == 0) ||
                      (index == 5 && item.jump_status == 0)
                    "
                    src="../assets/staticChild2.png"
                  />
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 2 && item.jump_status == 0) ||
                      (index == 6 && item.jump_status == 0)
                    "
                    src="../assets/staticChild3.png"
                  />
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 3 && item.jump_status == 0) ||
                      (index == 7 && item.jump_status == 0)
                    "
                    src="../assets/staticChild4.png"
                  />
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 0 && item.jump_status == 1) ||
                      (index == 4 && item.jump_status == 1)
                    "
                    src="../assets/childIcon1.gif"
                  />
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 1 && item.jump_status == 1) ||
                      (index == 5 && item.jump_status == 1)
                    "
                    src="../assets/childIcon2.gif"
                  />
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 2 && item.jump_status == 1) ||
                      (index == 6 && item.jump_status == 1)
                    "
                    src="../assets/childIcon3.gif"
                  />
                  <img
                    class="imgContainer"
                    v-if="
                      (index == 3 && item.jump_status == 1) ||
                      (index == 7 && item.jump_status == 1)
                    "
                    src="../assets/childIcon4.gif"
                  />
                </div>
              </div>
              <div class="checkView">
                <div>{{ item.group_name }}</div>
                <!-- <el-checkbox :label="item.id" :key="item.id">{{
              item.name
            }}</el-checkbox> -->
                <el-checkbox :label="item.id" :key="item.id"></el-checkbox>
              </div>
            </div>
          </div>
        </el-checkbox-group>
      </div>
      <div class="operatebox">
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
              </audio>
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
        <div class="box">
          <div class="smallbox">下一组</div>
        </div>
        <div class="box">
          <div class="smallbox" @click="startComplete">开始</div>
        </div>
        <div class="box"><div class="smallbox" @click="ResetEvent">复位</div></div>
        <div class="box"><div class="smallbox">加</div></div>
        <div class="box"><div class="smallbox">减</div></div>
        <div class="box">
          <div class="smallbox" @click="confirmEvent">确认得分</div>
        </div>
        <div class="connectbox">
          <div class="box1">
            <div class="smallbox1" @click="resetJump">重跳</div>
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
import {getMusicList, startMatch,resetMatch } from '../api/index'
export default {
  data() {
    return {
      voicevalue: true,
      matchList: [
        {
          id: 1,
          name: "选手1",
          status: 1,
        },
        {
          id: 2,
          name: "选手2",
          status: 1,
        },
        {
          id: 3,
          name: "选手3",
          status: 0,
        },
        {
          id: 4,
          name: "选手4",
          status: 0,
        },
        {
          id: 5,
          name: "选手1",
          status: 1,
        },
        {
          id: 6,
          name: "选手2",
          status: 1,
        },
        {
          id: 7,
          name: "选手3",
          status: 0,
        },
        {
          id: 8,
          name: "选手4",
          status: 0,
        },
      ],
      checkList: [],
      jumpState: false,
      groupname:'',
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
  mounted(){
    // this.initWebSocket();
    // this.linkWeb()
    // window.addEventListener("onmessageWS", this.getSocketData);
    this.getList();

  },
  methods: {
     // 连接$websocket
     async linkWeb(){
      this.$websocket.initWebSocket();
    },
    // 开始比赛
    async startComplete(){
      this.$websocket.sendWebsocket('start');
      this.$refs.resetAudio.play();
    },
    getSocketData(res) {
      this.matchList = res.detail.data.data
      this.groupname = res.detail.data.groupname
      // console.log(res,'接收信息')
    },
    handleCheckedCitiesChange(val) {
      console.log(val);
    },
    // 复位事件
    ResetEvent(){
      this.$refs.resetAudio.play();
    },
     // 重跳
     resetJump(){
      this.$websocket.sendWebsocket('reset');
      this.$refs.resetAudio.play();
    },
    // 确认得分
    confirmEvent(){
      this.$refs.confirmAudio.play();
    },
    // 进入表格
    goExcel(){
      this.$router.replace("/competeTeameight");
    },
    // 进入设置
    goInstall(){
      this.$router.replace("/install");
    },

    closeSocket(){
      this.$websocket.close()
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
<style>
.el-checkbox .el-checkbox__inner {
  width: 18px;
  height: 18px;
}
</style>
<style scoped>
/* 定义开启状态时的边框颜色 */
::v-deep .el-switch__core:not(.is-checked) {
  border: 1px solid white !important; /* 关闭状态边框颜色 */
}

/* 定义关闭状态时的边框颜色 */
.el-switch__core.is-checked {
  border: 1px solid white !important; /* 开启状态边框颜色 */
}
::v-deep .el-checkbox-group {
  width: 100%;
  height: 100%;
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
</style>
<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  overflow-y: hidden;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  font-size: 20px;
}
.mainbox {
  width: 100%;
  height: 100%;
  font-size: 20px;
  color: white;
  overflow-y: auto;
  position: relative;
}
.titlebox {
  width: 100%;
  height: 120px;
  display: flex;
  // justify-content: space-between;
  box-sizing: border-box;
  padding: 0 40px;
  background: url("../assets/installTitle.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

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
.teambox2 {
  width: 220px;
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
.headbox {
  width: 630px;
  height: 70px;
  background: url("../assets/PC-headIcon.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: aqua;
  margin: 0 auto;
  margin-top: 20px;
}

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
  width: 83%;
  height: 76%;
  // height: 600px;
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
}
.matchbox {
  width: 370px;
  // height: 320px;
  height: 47%;
  display: flex;
  flex-direction: column;
}
.timebox {
  width: 100%;
  height: 55px;
  line-height: 55px;
  text-align: center;
  color: white;
  font-size: 38px;
  font-weight: bold;
  background: url("../assets/timeIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.substancebox {
  flex: 1;
  background: url("../assets/PC-icon19.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding-top: 20px;
  box-sizing: border-box;
  position: relative;
}
.statusbox {
  width: 50px;
  // height: 50px;
  // background-color: rgb(0, 255, 85);
  margin-left: 30px;
}
.rankingbox {
  position: absolute;
  right: 10px;
  top: 10px;
  width: 80px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  // background-color: aqua;
  border-radius: 50%;
}
.ranking1{
  width:100%;
  height:100%;
  background:url('../assets/PC-icon28.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.ranking2{
  width:100%;
  height:100%;
  background:url('../assets/PC-icon29.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.ranking3{
  width:100%;
  height:100%;
  background:url('../assets/PC-icon30.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.ranking4{
  width:100%;
  height:100%;
  background:url('../assets/PC-icon31.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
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
  width: 15px;
  height: 15px;
  background-color: rgb(0, 219, 239);
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}
.tipsbox2 {
  width: 15px;
  height: 15px;
  background-color: #999;
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}
.viewbox {
  width: 100%;
  height: 60%;
  // background-color: burlywood;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
  position: relative;
}
.imgbox {
  position: absolute;
  width: 65px;
  height: 100px;
  right: 40px;
  bottom: 35px;
}
.imgContainer {
  width: 65px;
  height: 100px;
}
.depletebox {
}
.numbox {
  // flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);

  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 90px;
  font-weight: bold;
}
.namebox {
  width: 80%;
  // line-height: 40px;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  color: rgb(221, 221, 231);
  padding-bottom: 15px;
  box-sizing: border-box;
  border-bottom: 4px solid rgb(209, 204, 226);
}
.checkView {
  width: 70%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  line-height: 40px;
  margin: 0 auto;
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
  // margin-top: 40px;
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