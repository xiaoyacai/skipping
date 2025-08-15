<template>
  <MatchList :peopleNum="32" @data-updated="handleDataUpdated" :athleteList="athleteList">
    <template #views>
      <div class="timebox">{{ time }}</div>

      <div class="contentbox">
        <el-checkbox-group v-model="checkList" @change="handleCheckedCitiesChange">
          <div class="matchbox" v-for="(item, index) in data" :key="index">
            <div class="rankingbox">
              <div :class="item.rankingClass">
                <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
              </div>
            </div>
            <div class="checkView">
              <el-checkbox :label="item.groups_id" :key="item.groups_id"></el-checkbox>
              <div class="calbox">{{ item.cal }}</div>
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.status == 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
            </div>
            <div class="viewbox">
              <div class="numbox">{{ item.jump_times }}</div>
              <div class="namebox">{{ item.name }}</div>
              <div class="groupbox">{{ item.group_name }}</div>
            </div>
          </div>
        </el-checkbox-group>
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
      time: 0,
      data: [],
      athleteList: [],
      checkList: [],
    };
  },

  methods: {
    handleDataUpdated(data) {
      const newData = data;
      this.data = newData.newTableDta || [];
      // 数据加载完成后，隐藏loading
      this.loading = false;
      //  console.log(this.data);
      this.time = this.data[0].jump_time;
    },
    handleCheckedCitiesChange() {
      this.$nextTick(() => {
        this.athleteList = (this.checkList || []).map(item => Number(item));
        console.log("athleteList 更新后:", this.athleteList);
      });
    },
  },
};
</script>
  <style>
.el-checkbox .el-checkbox__inner {
  width: 18px;
  height: 18px;
}
.el-checkbox .el-checkbox__inner::after {
  height: 10px;
  left: 6px;
}
</style>
  <style scoped>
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
@import "../style/common.scss";
.timebox {
  width: 50%;
  height: 70px;
  line-height: 70px;
  text-align: center;
  color: rgb(255, 255, 255);
  font-size: 20px;
  background: url("../assets/timeIcon.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  z-index: 10;
  margin: 0 auto;
  margin-top: 20px;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  font-size: 48px;
  color: #fff;
  font-weight: bold;
}

.contentbox {
  // width: 86%;
  width: 1780px;
  height: 70%;
  // height: 600px;
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  // background-color: aquamarine;
}
.rankingbox {
  width: 80px;
  height: 80px;
  position: absolute;
  bottom: 0;
  left: 0;
}
.matchbox {
  width: 210px;
  // height: 160px;
  height: 23%;
  background: url("../assets/PC-thirtytwoIcon.png");
  // border: 1px solid #999;
  // margin-top: 10px;
  padding: 5px 15px;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: relative;
}

.statusbox {
  //   width: 100%;
  display: flex;
  //   justify-content: space-between;
  align-items: center;
  // background-color: rgb(0, 255, 85);
}
.signbox {
  width: 30px;
  height: 30px;
  line-height: 30px;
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
  line-height: 1;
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
.calbox {
  color: #fff;
  font-size: 16px;
}
.groupbox {
  font-size: 12px;
  color: #19e6ff;
}
.rankingtext {
  font-size: 36px;
}
</style>