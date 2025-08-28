<template >
  <MatchList
    @data-updated="handleDataUpdated"
    :peopleNum="peopleNum "
    :athleteList="athleteList"
    @update-athlete-list="handleUpdateAthleteList"
  >
    <template #views>
      <div class="contentbox">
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
                      ? 'singleplayer1'
                      : ''
                  "
                >
                  <div class="group" :class="item.selected ? 'activePlayer' : ''">
                    <div class="player">{{ item.name }}</div>
                    <div class="player">{{ item.name }}</div>
                  </div>
                </div>
              </div>
              <div class="bottombox">
                <div>队伍名称</div>
                <div>
                  <el-checkbox
                    class="large-checkbox"
                    v-model="checked1"
                    @change="(val) => handleCheckedChange(val, 2)"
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
                  <div class="group" :class="item.selected ? 'activePlayer' : ''">
                    <div class="player">{{ item.name }}</div>
                    <div class="player">{{ item.name }}</div>
                  </div>
                </div>
              </div>
              <div class="bottombox">
                <div>队伍名称</div>
                <div>
                  <el-checkbox
                    class="large-checkbox"
                    v-model="checked2"
                    @change="(val) => handleCheckedChange(val, 4)"
                  ></el-checkbox>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </MatchList>
</template>
  
  <script>
import MatchList from "../components/MatchList.vue";
export default {
  components: {
    MatchList,
  },
  data() {
    return {
      athleteList: [],
      peopleNum: 24,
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
    };
  },
  mounted() {},
  methods: {
    handleDataUpdated(newData) {},
    // 处理选择框变化
    handleCheckedChange(checked, groupId) {
      if (checked) {
        // 如果选中，将 groupId 添加到 athleteList 中（避免重复添加）
        if (!this.athleteList.includes(groupId)) {
          this.athleteList.push(groupId);
        }
      } else {
        // 如果取消选中，从 athleteList 中移除 groupId
        const index = this.athleteList.indexOf(groupId);
        if (index > -1) {
          this.athleteList.splice(index, 1);
        }
      }
      console.log("athleteList 更新后:", this.athleteList);
    },
    handleUpdateAthleteList(newAthleteList) {
      // 清空 athleteList
      this.athleteList = newAthleteList;
      // 同时清空 checkbox 状态
      this.checked1 = false;
      this.checked2 = false;
      this.$store.dispatch("setSelectAllStatus", false);
    },
  },
};
</script>
  

  <style lang="scss" scoped>
@import "../style/common.scss";
::v-deep .large-checkbox .el-checkbox__inner {
  width: 24px;
  height: 24px;
}

::v-deep .large-checkbox .el-checkbox__inner::after {
  height: 14px;
  left: 8px;
  top: 2px;
  width: 6px;
}
.contentbox {
  width: 88%;

  margin: 110px auto 50px;
  background: url("../assets/PC-icon11.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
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
  font-size: 64px;
  font-weight: bold;
  color: #fff;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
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
  width: 620px;
  height: 560px;
  display: flex;
  background: url("../assets/PC-icon26.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: #ff512f;
  box-sizing: border-box;
  position: relative;
}
.markbox {
  position: absolute;
  top: -160px;
  left: 0px;
  width: 520px;
  // width:100%;
  height: 180px;
  background: url("../assets/PC-icon32.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.matchbox2 {
  width: 620px;
  height: 560px;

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
.right2 {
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
  background-color: rgb(0, 255, 85);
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
  color: #fff;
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
  background-color: rgb(231 182 109 / 57%);
}
.singleplayer1 {
  background-color: rgba(126, 224, 248, 0.507);
}
.bottombox {
  color: #19e6ff;
  /* 亮蓝色 */
  font-weight: 500;
  /* 加粗 */
  letter-spacing: 2px;
  /* 字间距适当 */
  font-family: "Microsoft YaHei", "Arial", sans-serif;
  max-width: 90%;
  white-space: nowrap;
  //  flex: 1;
  display: flex;
  width: 70%;
  margin: 0 auto;
  height: 70px;
  line-height: 70px;
  font-size: 24px;
  justify-content: space-between;
  // background-color: #ff512f;
  //   height: 60px;
  //   line-height: 60px;
}

.tipbox {
  width: 40px;
  text-align: center;
  height: 40px;
  line-height: 40px;
}
</style>