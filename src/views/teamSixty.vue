<template>
  <MatchList
    :peopleNum="60"
    @data-updated="handleDataUpdated"
    :athleteList="athleteList"
    @update-athlete-list="handleUpdateAthleteList"
  >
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
              <div class="calnox">{{ item.cal }}</div>
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>

                <div class="tipsbox1" v-if="item.device_online === 1"></div>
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
      data: this.createEmptyData(), // 初始化空数据
      checkList: [],
      time: 0,
      athleteList: [],
    };
  },

  methods: {
    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 60; i++) {
        emptyData.push({
          groups_id: i + 1,
          name: this.language !== 1 ? "No Date" : "无数据",
          group_name: "",
          jump_time: "00:00.00",
          cal: 0,
          status: "",
          device_online: 0,
          jump_times: 0,
          project: "",
          number: 0,
          list: [],
          isEmpty: true,
          ranking: 0,
          rankingClass: "",
        });
      }
      return emptyData;
    },
    // 新增：处理 athleteList 更新
    handleUpdateAthleteList(newAthleteList) {
      // 清空 athleteList
      this.athleteList = newAthleteList;
      // 同时清空 checkbox 状态
      this.checkList = [];
    },
    handleCheckedCitiesChange() {
      this.$nextTick(() => {
        this.athleteList = (this.checkList || []).map(item => Number(item));
        console.log("athleteList 更新后:", this.athleteList);
      });
    },
    handleDataUpdated(data) {
      const newData = data;
      this.data = newData.newTableDta || [];
      this.time = this.data[0].jump_time;
      // 数据加载完成后，隐藏loading
      this.loading = false;
      //  console.log(this.data)
    },
  },
};
</script>
    <style>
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
  z-index: 9;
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
  margin: 0 auto 20px;
}
.matchbox {
  position: relative;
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
.rankingbox {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 60px;
}
.rankingtext {
  font-size: 26px;
  transform: translateY(5px);
}
.statusbox {
  display: flex;

  align-items: center;
}
.calnox {
  color: #fff;
}
.signbox {
  width: 25px;
  height: 25px;
  line-height: 25px;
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
  font-size: 54px;
  line-height: 1;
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
.groupbox {
  font-size: 12px;
  color: #19e6ff;
}
.checkView {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  //   line-height: 40px;
  margin: 0 auto;
}
</style>