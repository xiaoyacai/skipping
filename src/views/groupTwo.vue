<template>
  <div class="main">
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
      <div>
        语音播报
        <el-switch
          v-model="voicevalue"
          active-color="#13ce66"
          inactive-color="#ff4949"
        >
        </el-switch>
      </div>
      <div>
        <i class="el-icon-s-tools"></i>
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
        <div class="matchbox">
          <div class="topbox">
            <div>
              <div class="signbox">1</div>
              <div class="tipsbox1" v-if="group1.status == 1"></div>
              <div class="tipsbox2" v-else></div>
            </div>
            <div>
              <div class="numbox">2</div>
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
        <div class="vsbox">
          <div class="tipbox">VS</div>
        </div>
        <div class="matchbox">
          <div class="topbox">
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
          </div>
        </div>
      </div>
    </div>
    <!-- 按钮操作 -->
    <div class="operatebox">
      <div class="text">1</div>
      <div>2</div>
      <div>3</div>
      <div>4</div>
      <div>1</div>
      <div>2</div>
      <div>3</div>
      <div>4</div>
    </div>
  </div>
</template>
  
  <script>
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
    };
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
.main {
  width: 100%;
  height: 100%;
  overflow-y: hidden;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  font-size: 20px;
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
  width: 86%;
  // height: 560px;
  height: 70%;
  background-color: rgb(11, 197, 11);
  margin: 0 auto;
  //   display: flex;
  //   justify-content: space-between;
  margin-top: 50px;
  // position: relative;
  padding: 50px;
  box-sizing: border-box;
}
.content {
  width: 100%;
  height: 100%;
  background-color: rgb(12, 94, 12);
  display: flex;
  justify-content: space-between;
  position: relative;
}
.timebox {
  width: 100%;
  position: absolute;
  top: -100px;
}
.time {
  width: 40%;
  height: 80px;
  line-height: 80px;
  background-color: chartreuse;
  margin: 0 auto;
  text-align: center;
}
.matchbox {
  width: 500px;
  // height: 560px;
  height: 100%;
  border: 1px solid #999;
  display: flex;
  flex-direction: column;
}
.topbox {
  width: 100%;
  height: 220px;
  //   background-color: chocolate;
  display: flex;
  //   justify-content: space-between;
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
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);
  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 110px;
  font-weight: bold;
  line-height: 220px;
  margin-left: 120px;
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
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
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
  //  flex: 1;
  display: flex;
  width: 100%;
  height: 70px;
  line-height: 70px;
  display: flex;
  justify-content: space-between;
  //   height: 60px;
  //   line-height: 60px;
}

.tipbox {
  width: 40px;
  text-align: center;
  height: 40px;
  line-height: 40px;
}
.operatebox {
  width: 100%;
  position: absolute;
  left: 0;
  bottom: 30px;
  box-sizing: border-box;
  padding: 0 40px;
  display: flex;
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
</style>