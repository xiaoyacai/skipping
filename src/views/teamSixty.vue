<template>
  <div class="main">
    <div class="mainbox">
      <div class="logbox"></div>
      <div class="teambox1">组号</div>
      <div class="titlebox">
        <div class="headbox">60</div>
      </div>
      <div class="teambox2">{{ groupname }}</div>
      <div class="listbox">
        <div class="list1" @click="goExcel"></div>
        <div class="list2" @click="goInstall"></div>
      </div>
      <div class="setbox">
        <div class="videobox">
          <span v-if="$store.state.language == 1">Voice Announcements</span>
          <span v-if="$store.state.language != 1">语音播报</span>
          <el-switch
            v-model="voicevalue"
            active-color="#13ce66"
            inactive-color="#ff4949"
          >
          </el-switch>
        </div>
        <!-- 计时器 -->
        <div class="timebox">{{ gametime }}</div>
        <!-- <div>
            <i class="el-icon-s-tools"></i>
          </div> -->
      </div>
      <div class="contentbox">
        <el-checkbox-group
          v-model="checkList"
          @change="handleCheckedCitiesChange"
        >
          <div class="matchbox" v-for="(item, index) in matchList" :key="index">
            <!-- <div class="timebox">00:00:00</div> -->
            <!-- <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.status == 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
              <div class="consumebox">500 cal</div>
              <div class="viewbox">
                <div class="numbox">2</div>
                <div class="namebox">张三</div>
              </div> -->
            <div class="checkView">
              <el-checkbox
                :label="item.user_id"
                :key="item.user_id"
              ></el-checkbox>
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.online == 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
            </div>
            <div class="viewbox">
              <div class="numbox">{{ item.jump_times }}</div>
              <div class="namebox">{{ item.user_name }}</div>
            </div>
            <div style="color: white; font-size: 14px">
              {{ item.group_name }}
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
                <!-- <source :src="src" type="audio/mpeg" /> -->
                <source src="../assets/video/Call.mp3" type="audio/mpeg" />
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
        <div class="box">
          <div class="smallbox" v-throttle ="next">{{$store.state.language == 1?'Next':'下一组'}}</div>
        </div>
        <div class="box">
          <div class="smallbox" v-throttle ="startComplete">{{ button_name }}</div>
        </div>
        <div class="box">
          <div class="smallbox" v-throttle ="ResetEvent">{{$store.state.language == 1?'Reset':'复位'}}</div>
        </div>
        <div class="box"><div class="smallbox" v-throttle ="add">{{$store.state.language == 1?'Add':'加'}}</div></div>
        <div class="box"><div class="smallbox" v-throttle ="minus">{{$store.state.language == 1?'Subtract':'减'}}</div></div>
        <div class="box">
          <div class="smallbox" v-throttle ="confirmEvent">
            {{$store.state.language == 1?'Confirm':'确认得分'}}
          </div>
        </div>
        <div class="connectbox">
          <div class="box1">
            <div class="smallbox1" @click="resetJump">{{$store.state.language == 1?'Again':'重跳'}}</div>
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
import { getMusicList, startMatch, resetMatch,getCompetitionStatus } from "../api/index";
export default {
  directives: {
    throttle: {
      inserted: (el, binding, vnode) => {
        let timer = null; // 定义一个定时器变量
        el.addEventListener('click', () => { // 监听点击事件
          if (timer) return; // 如果定时器存在，则不执行下面的代码，防止重复触发
          timer = setTimeout(() => { // 设置定时器，延迟执行操作
            binding.value(); // 执行绑定的方法
            clearTimeout(timer); // 清除定时器，防止多次触发时重复计时
            timer = null; // 重置定时器变量为null，以便下次点击可以重新设置定时器
          }, 1000); // 防抖时间为1000毫秒，可根据需要调整时间或使用节流时间间隔设置方式。注意：这里实际上是节流，如果想实现防抖效果需要将setTimeout放在函数最开始的位置。
        });
      }
    }
  },
  data() {
    return {
      complectId: "",
      voicevalue: true,
      matchList: [
        {
          user_id: 1,
          user_name: "选手1",
          jump_times: 0,
          online: 0,
        },
        {
          user_id: 2,
          user_name: "选手2",
          jump_times: 0,
          online: 0,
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
        {
          id: 9,
          name: "选手1",
          status: 1,
        },
        {
          id: 10,
          name: "选手2",
          status: 1,
        },
        {
          id: 11,
          name: "选手3",
          status: 0,
        },
        {
          id: 12,
          name: "选手4",
          status: 0,
        },
        {
          id: 13,
          name: "选手1",
          status: 1,
        },
        {
          id: 14,
          name: "选手2",
          status: 1,
        },
        {
          id: 15,
          name: "选手3",
          status: 0,
        },
        {
          id: 16,
          name: "选手4",
          status: 0,
        },
        {
          id: 17,
          name: "选手1",
          status: 1,
        },
        {
          id: 18,
          name: "选手2",
          status: 1,
        },
        {
          id: 19,
          name: "选手3",
          status: 0,
        },
        {
          id: 20,
          name: "选手4",
          status: 0,
        },
        {
          id: 21,
          name: "选手1",
          status: 1,
        },
        {
          id: 22,
          name: "选手2",
          status: 1,
        },
        {
          id: 23,
          name: "选手3",
          status: 0,
        },
        {
          id: 24,
          name: "选手4",
          status: 0,
        },
        {
          id: 25,
          name: "选手1",
          status: 1,
        },
        {
          id: 26,
          name: "选手2",
          status: 1,
        },
        {
          id: 27,
          name: "选手3",
          status: 0,
        },
        {
          id: 28,
          name: "选手4",
          status: 0,
        },
        {
          id: 29,
          name: "选手1",
          status: 1,
        },
        {
          id: 30,
          name: "选手2",
          status: 1,
        },
        {
          id: 31,
          name: "选手3",
          status: 0,
        },
        {
          id: 32,
          name: "选手4",
          status: 0,
        },
        {
          id: 33,
          name: "选手1",
          status: 1,
        },
        {
          id: 34,
          name: "选手2",
          status: 1,
        },
        {
          id: 35,
          name: "选手3",
          status: 0,
        },
        {
          id: 36,
          name: "选手4",
          status: 0,
        },
        {
          id: 37,
          name: "选手1",
          status: 1,
        },
        {
          id: 38,
          name: "选手2",
          status: 1,
        },
        {
          id: 39,
          name: "选手3",
          status: 0,
        },
        {
          id: 40,
          name: "选手4",
          status: 0,
        },
        {
          id: 41,
          name: "选手1",
          status: 1,
        },
        {
          id: 42,
          name: "选手2",
          status: 1,
        },
        {
          id: 43,
          name: "选手3",
          status: 0,
        },
        {
          id: 44,
          name: "选手4",
          status: 0,
        },
        {
          id: 45,
          name: "选手1",
          status: 1,
        },
        {
          id: 46,
          name: "选手2",
          status: 1,
        },
        {
          id: 47,
          name: "选手3",
          status: 0,
        },
        {
          id: 48,
          name: "选手4",
          status: 0,
        },
        {
          id: 49,
          name: "选手1",
          status: 1,
        },
        {
          id: 50,
          name: "选手2",
          status: 1,
        },
        {
          id: 51,
          name: "选手3",
          status: 0,
        },
        {
          id: 52,
          name: "选手4",
          status: 0,
        },
        {
          id: 53,
          name: "选手1",
          status: 1,
        },
        {
          id: 54,
          name: "选手2",
          status: 1,
        },
        {
          id: 55,
          name: "选手3",
          status: 0,
        },
        {
          id: 56,
          name: "选手4",
          status: 0,
        },
        {
          id: 57,
          name: "选手1",
          status: 1,
        },
        {
          id: 58,
          name: "选手2",
          status: 1,
        },
        {
          id: 59,
          name: "选手3",
          status: 0,
        },
        {
          id: 60,
          name: "选手4",
          status: 0,
        },
      ],
      checkList: [],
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
   
   this.linkWeb();
    this.getList();
    window.addEventListener("onmessageWS", this.getSocketData);
  },
  methods: {
    async getCompetitionStatus(){
      let res = await getCompetitionStatus()
    },
    // 连接$websocket
    async linkWeb() {
      this.$websocket.initWebSocket();
      this.getCompetitionStatus()
    },
    // 开始比赛
    startComplete() {
      if (this.Competition_status == "running") {
        let obj = {
          type: "pause",
        };
        let objStr = JSON.stringify(obj);
        this.$websocket.sendWebsocket(objStr);
      } else if (this.Competition_status == "paused") {
        let obj = {
          type: "resume",
        };
        let objStr = JSON.stringify(obj);
        this.$websocket.sendWebsocket(objStr);
      } else {
        let obj = {
          type: "start",
        };
        let objStr = JSON.stringify(obj);
        this.$websocket.sendWebsocket(objStr);
      }
      this.$refs.resetAudio.play();
    },
    // 接收消息
    getSocketData(res) {
      //console.log(res,'接收信息11111')
      if (res.detail.data.type == 0) {
        this.matchList = res.detail.data.data;
        this.gametime = res.detail.data.gametime;
        this.groupname = res.detail.data.groupname;
      }
      // 开始按钮
      if (res.detail.data.type == 1) {
        this.button_name = res.detail.data.button_name;
        this.type = res.detail.data.type;
        this.Competition_status = res.detail.data.Competition_status;
      }
      // 错误提示
      if (res.detail.data.type == 404) {
        this.$message.error(res.detail.data.info);
      }
      // 成功提示
      if (res.detail.data.type == 200) {
        this.$message.success(res.detail.data.info);
      }
    },
    // 复位事件
    ResetEvent() {
      if (this.checkList.length > 0) {
        let obj = {
          type: "reset",
          user_ids: this.checkList,
        };
        let objStr = JSON.stringify(obj);
        this.$websocket.sendWebsocket(objStr);
        this.checkList = [];
      } else {
        this.$message.warning("请选择需要复位的运动员！");
      }
      this.$refs.resetAudio.play();
    },
    // 重跳
    resetJump() {
      let obj = {
        type: "restart",
      };
      let objStr = JSON.stringify(obj);
      this.$websocket.sendWebsocket(objStr);
      this.$refs.resetAudio.play();
    },
    // 确认得分
    confirmEvent() {
      console.log(123)
      let obj = {
        type: "confirm",
      };
      let objStr = JSON.stringify(obj);
      this.$websocket.sendWebsocket(objStr);
      this.$refs.confirmAudio.play();
      // this.$websocket.close()
    },
    // 加
    add() {
      if (this.checkList.length > 0) {
        let obj = {
          type: "add",
          user_ids: this.checkList,
        };
        let objStr = JSON.stringify(obj);
        this.$websocket.sendWebsocket(objStr);
        this.checkList = [];
      } else {
        this.$message.warning("请选择需要增加的运动员！");
      }
      this.$refs.resetAudio.play();
    },
    // 减
    minus() {
      if (this.checkList.length > 0) {
        let obj = {
          type: "minus",
          user_ids: this.checkList,
        };
        let objStr = JSON.stringify(obj);
        this.$websocket.sendWebsocket(objStr);
        this.checkList = [];
      } else {
        this.$message.warning("请选择需要增加的运动员！");
      }
      this.$refs.resetAudio.play();
    },
    // 下一组
    next() {
      if (this.Competition_status != "confirmed") {
        this.$confirm("当前比赛尚未完成，是否强制进入下一组?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            let obj = {                                        
              type: "nextgroup",
            };
            let objStr = JSON.stringify(obj);
            this.$websocket.sendWebsocket(objStr);
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "已取消",
            });
          });
      } else {
        let obj = {
          type: "nextgroup",
        };
        let objStr = JSON.stringify(obj);
        this.$websocket.sendWebsocket(objStr);
      }
      this.$refs.resetAudio.play();
    },
    // 进入表格
    goExcel() {
      this.$router.replace("/competeTeamsixty");
    },
    // 进入设置
    goInstall() {
      this.$router.replace("/install");
    },
    handleCheckedCitiesChange(val) {
      console.log(val, "111");
      console.log(this.checkList);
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
    @import '../style/common.scss';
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
  // background-color: aqua;
  // justify-content: space-between;
  box-sizing: border-box;
  padding: 0 40px;
  position: relative;
  margin-top: 10px;
  .videobox {
    position: absolute;
    left: 70px;
    bottom: 0;
    color: white;
    font-size: 22px;
    font-weight: bold;
  }
  .timebox {
    width: 50%;
    height: 70px;
    line-height: 70px;
    text-align: center;
    color: white;
    font-size: 50px;
    font-weight: bold;
    background: url("../assets/timeIcon.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    // background-color: chocolate;
    margin: 0 auto;
  }
}
.contentbox {
  // width: 86%;
  width: 1780px;
  height: 72%;
  // height: 600px;
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}
.matchbox {
  width: 170px;
  // height: 110px;
  height: 16%;
  // border: 1px solid #999;
  background: url("../assets/PC-sixtyIcon.png");
  padding: 3px 10px;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.timebox {
  width: 100%;
  height: 50px;
  line-height: 50px;
  text-align: center;
  background-color: #fff;
  color: black;
  font-size: 20px;
}
.statusbox {
  //   width: 100%;
  display: flex;
  //   justify-content: space-between;
  align-items: center;
}
.signbox {
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  border-radius: 50%;
  // border: 1px solid green;
  font-size: 16px;
  // margin: 0 auto;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 700;
  margin-right: 10px;
}
.tipsbox1 {
  width: 15px;
  height: 15px;
  background-color: rgb(0, 219, 239);
  border-radius: 50%;
  // margin: auto 0;
  margin-top: 6px;
}
.tipsbox2 {
  width: 15px;
  height: 15px;
  background-color: #999;
  border-radius: 50%;
  // margin: auto 0;
  margin-top: 6px;
}
.consumebox {
  float: right;
  font-size: 18px;
  font-weight: bold;
  color: rgb(221, 221, 231);
}
.viewbox {
  width: 100%;
  //   height: 60%;
  // background-color: burlywood;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
  margin-top: -20px;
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
  font-size: 38px;
  font-weight: bold;
}
.namebox {
  width: 80%;
  // line-height: 40px;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: rgb(221, 221, 231);
  //   background-color: blue;
  // border-bottom: 4px solid rgb(209, 204, 226);
}
.checkView {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  //   line-height: 40px;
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
  margin-top: 20px;
}
.musicbox {
  width: 300px;
  height: 55px;
  // background-color: aqua;
  background: url("../assets/PC-icon17.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.music {
  width: 280px;
  height: 45px;
  margin: auto;
  margin-top: 6px;
  background: url("../assets/PC-icon18.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  display: flex;
}
.mp3box {
  width: 180px;
  height: 42px;
  line-height: 45px;
  color: white;
  text-align: center;
  padding-left: 8px;
  font-size: 16px;
  overflow: hidden;
  //background-color: aqua;
}
.applybox {
  width: 30px;
  height: 30px;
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
  height: 55px;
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
  height: 45px;
  line-height: 40px;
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
  height: 55px;
  // background-color: aqua;
  display: flex;
}
.box1 {
  width: 220px;
  height: 55px;
  background: url("../assets/PC-icon14.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.smallbox1 {
  width: 140px;
  height: 45px;
  line-height: 40px;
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
  height: 80px;
  background: url("../assets/PC-icon16.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: -25px;
}
.specialbox:hover {
  flex: 1;
  height: 80px;
  background: url("../assets/PC-icon15.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: -25px;
}
</style>