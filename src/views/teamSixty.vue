<template>
  <div class="main">
    <div class="mainbox">
      <div class="logbox"></div>
      <div class="teambox1">组号</div>
      <div class="titlebox">
        <div class="headbox"></div>
      </div>
      <div class="teambox2">小组名称</div>
      <div class="listbox">
        <div class="list1"></div>
        <div class="list2"></div>
      </div>
      <div class="setbox">
        <div class="videobox">
          语音播报
          <el-switch
            v-model="voicevalue"
            active-color="#13ce66"
            inactive-color="#ff4949"
          >
          </el-switch>
        </div>
        <!-- 计时器 -->
        <div class="timebox">60</div>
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
              <el-checkbox :label="item.id" :key="item.id"></el-checkbox>
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.status == 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
            </div>
            <div class="viewbox">
              <div class="numbox">156</div>
              <div class="namebox">张三</div>
              <!-- <div class="namebox">张三</div> -->
            </div>
          </div>
        </el-checkbox-group>
      </div>
      <div class="operatebox">
        <div class="musicbox">1</div>
        <div class="box">2</div>
        <div class="box">3</div>
        <div class="box">4</div>
        <div class="box">1</div>
        <div class="box">2</div>
        <div class="box">3</div>
        <div class="box">4</div>
      </div>
    </div>
  </div>
</template>
    
    <script>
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
    };
  },
  methods: {
    handleCheckedCitiesChange(val) {
      console.log(val);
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
    color: black;
    font-size: 20px;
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
  //position: absolute;
  // left: 0;
  // bottom: 10px;
  box-sizing: border-box;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  // background-color: aqua;
  margin-top: 20px;
}
.musicbox {
  width: 260px;
  height: 55px;
  background-color: aqua;
}
.box {
  width: 180px;
  height: 55px;
  background-color: aqua;
}
</style>