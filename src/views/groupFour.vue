<template>
  <MatchList
    @data-updated="handleDataUpdated"
    :peopleNum="peopleNum "
    :athleteList="athleteList"
    @update-athlete-list="handleUpdateAthleteList"
  >
    <template #views>
      <div class="contentbox">
        <el-checkbox-group v-model="checkList" @change="handleCheckedCitiesChange">
          <div class="matchbox" v-for="(item, index) in matchList" :key="index">
            <div class="timebox">00:00:00</div>

            <div class="substancebox">
              <div class="cla">0.00</div>
              <!-- <div class="markbox"></div> -->
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.status == 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
              <div class="viewbox">
                <div class="numbox">2</div>
                <div class="namebox">
                  <div
                    class="playerbox"
                    v-for="(item, index) in item.palyer"
                    :key="index"
                    :class="index % 2 == 0 ? 'singleplayer' : ''"
                  >
                    <div
                      class="player"
                      @click="select1(item)"
                      :class="item.selected ? 'activePlayer' : ''"
                    >
                      <div>{{ item.name }}</div>
                      <div>{{ item.name }}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="checkView">
                <div class="group-name">队伍名称</div>
                <el-checkbox :label="item.id" :key="item.id">
                  {{
                  item.name
                  }}
                </el-checkbox>
              </div>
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
      voicevalue: true,
      matchList: [
        {
          id: 1,
          name: "选手1",
          status: 1,
          palyer: [
            {
              id: "101",
              name: "选手1",
              selected: false,
            },
            {
              id: "102",
              name: "选手2",
              selected: false,
            },
            {
              id: "103",
              name: "选手3",
              selected: false,
            },
            {
              id: "104",
              name: "选手4",
              selected: false,
            },
            {
              id: "105",
              name: "选手5",
              selected: false,
            },
            {
              id: "106",
              name: "选手6",
              selected: false,
            },
          ],
        },
        {
          id: 2,
          name: "选手2",
          status: 1,
          palyer: [
            {
              id: "107",
              name: "选手1",
              selected: false,
            },
            {
              id: "108",
              name: "选手2",
              selected: false,
            },
            {
              id: "109",
              name: "选手3",
              selected: false,
            },
            {
              id: "110",
              name: "选手4",
              selected: false,
            },
            {
              id: "111",
              name: "选手5",
              selected: false,
            },
            {
              id: "112",
              name: "选手6",
              selected: false,
            },
          ],
        },
        {
          id: 3,
          name: "选手3",
          status: 0,
          palyer: [
            {
              id: "113",
              name: "选手1",
              selected: false,
            },
            {
              id: "114",
              name: "选手2",
              selected: false,
            },
            {
              id: "115",
              name: "选手3",
              selected: false,
            },
            {
              id: "116",
              name: "选手4",
              selected: false,
            },
            {
              id: "117",
              name: "选手5",
              selected: false,
            },
            {
              id: "118",
              name: "选手6",
              selected: false,
            },
          ],
        },
        {
          id: 4,
          name: "选手4",
          status: 0,
          palyer: [
            {
              id: "119",
              name: "选手1",
              selected: false,
            },
            {
              id: "120",
              name: "选手2",
              selected: false,
            },
            {
              id: "121",
              name: "选手3",
              selected: false,
            },
            {
              id: "122",
              name: "选手4",
              selected: false,
            },
            {
              id: "123",
              name: "选手5",
              selected: false,
            },
            {
              id: "124",
              name: "选手6",
              selected: false,
            },
          ],
        },
      ],
      // 选择的组
      checkList: [],
      athleteList: [],
      peopleNum: 24,
    };
  },
  mounted() {},
  methods: {
    handleDataUpdated() {
      // 处理数据更新的逻辑
    },

    handleUpdateAthleteList(newAthleteList) {
      // 清空 athleteList
      this.athleteList = newAthleteList;
      // 同时清空 checkbox 状态
      this.checkList = [];
      this.$store.dispatch("setSelectAllStatus", false);
    },

    // 如果这个方法在 mounted 中被调用，需要实现它
    getList() {
      // 获取列表数据的逻辑
      console.log("Getting list data");
    },

    select1(item) {
      // 选择第一个队伍选手的逻辑
      item.selected = !item.selected;
    },

    select2(item) {
      // 选择第二个队伍选手的逻辑
      item.selected = !item.selected;
    },

    changeCheck1(value) {
      // 处理第一个队伍复选框变化
      console.log("Checkbox 1 changed:", value);
    },

    changeCheck2(value) {
      // 处理第二个队伍复选框变化
      console.log("Checkbox 2 changed:", value);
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


<style scoped>
::v-deep .el-checkbox-group {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  color: black !important;
  font-size: 16px;
}

::v-deep .el-checkbox__label {
  padding: 0;
  width: 0;
  font-size: 0;
}

::v-deep .el-checkbox__input {
  width: 26px;
  /* 调大宽度 */
  height: 26px;
  /* 调大高度 */
}

::v-deep .el-checkbox__inner {
  width: 26px !important;
  /* 调大宽度 */
  height: 26px !important;
  /* 调大高度 */
  background-color: rgb(74, 53, 132) !important;
  /* 未选中时的背景色 */

  border: none !important;
  /* 去掉边框 */
  box-shadow: none !important;
}

::v-deep .el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: rgb(132, 102, 212) !important;
  /* 选中时的颜色（可自定义） */
  border: none !important;
}

::v-deep .el-checkbox__inner::after {
  border-color: #fff !important;
  /* 对勾为白色 */
  left: 10px !important;
  /* 对勾位置适配大尺寸 */
  top: 4px !important;
  width: 6px !important;
  height: 12px !important;
}
</style>
<style lang="scss" scoped>
@import "../style/common.scss";

.contentbox {
  width: 86%;
  // height: 76%;
  height: 740px;
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  margin: 80px auto 40px;
}

.matchbox {
  width: 350px;
  height: 100%;
  // height: 560px;
  display: flex;
  flex-direction: column;
  // background-color: brown;
}

@font-face {
  font-family: "Digital-7";
  src: url("../../public/fonts/digital-7.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
}

.timebox {
  width: 100%;
  height: 80px;
  line-height: 80px;
  text-align: center;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  font-size: 44px;
  font-weight: bold;
  color: #fff;
  background: url("../assets/timeIcon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.substancebox {
  flex: 1;
  background: url("../assets/four-icon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding-top: 50px;
  box-sizing: border-box;
  position: relative;
}
.cla {
  width: 100%;
  text-align: center;
  position: absolute;
  top: 10px;
  font-size: 32px;
  font-weight: bold;
  color: #cbb4e7;
}
.markbox {
  position: absolute;
  top: 20px;
  right: -20px;
  width: 90px;
  height: 90px;
  background: url("../assets/PC-icon28.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.statusbox {
  width: 50px;
  margin-left: 30px;
  margin-top: 15px;
  // height: 50px;
  // background-color: rgb(0, 255, 85);
}

.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border-radius: 50%;
  background-color: rgb(42, 22, 112);
  color: rgb(212, 184, 242);
  font-weight: 800;
  font-size: 24px;
  margin: 0 auto;
}

.tipsbox1 {
  width: 20px;
  height: 20px;
  background-color: rgb(119, 0, 255);
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.tipsbox2 {
  width: 20px;
  height: 20px;
  background-color: #999;
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.viewbox {
  width: 100%;
  height: 74%;
  // background-color: burlywood;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
}

.numbox {
  flex: 1;
  // display: flex;
  // justify-content: center;
  // align-items: center;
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
  font-size: 94px;
  font-weight: bold;
}

.namebox {
  width: 86%;
  margin: 0 auto;
  padding-bottom: 10px;
  border-bottom: 4px solid rgb(209, 204, 226);
}

.playerbox {
  width: 100%;
  // height: 35px;
  // line-height: 35px;
  // color: white;
  // display: flex;
  // justify-content: space-between;
  margin-top: 6px;
}

.singleplayer {
  background-color: rgb(68, 44, 130);
}

.player {
  width: 100%;
  height: 45px;
  line-height: 45px;
  color: white;
  display: flex;
  justify-content: space-between;
  padding: 0 8px;
  box-sizing: border-box;
}

.activePlayer {
  border: 1px solid #fff;
}

.checkView {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 64%;
  height: 40px;
  line-height: 50px;
  margin: 0 auto;
  // margin-top: 15px;
  // border-top: 3px solid #999
}

.group-name {
  color: #19e6ff;
  /* 亮蓝色 */
  font-size: 24px;
  /* 字号大一些，可根据实际调整 */
  font-weight: 500;
  /* 加粗 */
  letter-spacing: 2px;
  /* 字间距适当 */
  font-family: "Microsoft YaHei", "Arial", sans-serif;
}
</style>