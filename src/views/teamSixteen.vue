<template>
  <MatchList :peopleNum="16" @data-updated="handleDataUpdated" :athleteList="athleteList">
    <template #views>
      <div class="contentbox">
        <el-checkbox-group v-model="checkList" @change="handleCheckedCitiesChange">
          <div class="matchbox" v-for="(item, index) in data" :key="index">
            <div class="rankingbox">
              <div :class="item.rankingClass">
                <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
              </div>
            </div>
            <div class="timebox">{{ item.jump_time }}</div>
            <div class="statusbox">
              <div class="signbox">{{ index + 1 }}</div>

              <div class="tipsbox1" v-if="item.status == 1"></div>
              <div class="tipsbox2" v-else></div>
            </div>
            <div class="consumebox">{{ item.cal }}</div>
            <div class="viewbox">
              <div class="numbox">{{ item.jump_times }}</div>
              <div class="namebox">{{ item.name }}</div>
            </div>
            <div class="checkView">
              <div>{{ item.group_name }}</div>

              <el-checkbox :label="item.groups_id" :key="item.groups_id"></el-checkbox>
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
      //  console.log(this.data)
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
  display: flex;
  align-items: center;
  justify-content: center;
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
  position: absolute;
  width: 100%;
  height: 50px;
  top: -20px;
  left: 0;
  line-height: 50px;
  text-align: center;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  font-size: 34px;
  color: #fff;
  font-weight: bold;
  background: url("../assets/timeIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: chocolate;
}

.contentbox {
  // width: 86%;
  width: 1740px;
  height: 71%;
  // height: 600px;
  margin: 80px auto 0;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  // background-color: aquamarine;
}
.matchbox {
  position: relative;
  width: 200px;
  // height: 300px;
  height: 42%;
  //border: 1px solid #999;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  padding: 30px 15px 20px;
  box-sizing: border-box;
  background: url("../assets/sixteenIcon.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.rankingbox {
  width: 80px;
  height: 80px;
  right: 0;
  position: absolute;
}
.statusbox {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 6px 0 0;
  box-sizing: border-box;
  // background-color: rgb(0, 255, 85);
}
.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border-radius: 50%;
  // border: 1px solid green;
  font-size: 20px;
  // margin: 0 auto;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 800;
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
  position: absolute;
  width: 100%;
  text-align: center;
  float: right;
  font-size: 18px;
  font-weight: bold;
  color: rgb(221, 221, 231);
}
.viewbox {
  width: 100%;

  // background-color: burlywood;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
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
  font-size: 130px;
  font-weight: bold;
}
.namebox {
  width: 80%;
  // line-height: 40px;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  color: rgb(221, 221, 231);
  // border-bottom: 4px solid rgb(209, 204, 226);
}
.checkView {
  width: 80%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #19e6ff;
  margin: 0 auto;
}
.rankingtext {
  font-size: 36px;
  transform: translateY(5px);
}
</style>