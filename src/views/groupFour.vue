<template>
  <div class="main">
    <div class="titlebox">
      <div>1</div>
      <div>比赛名称</div>
      <div>3</div>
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
    <div class="contentbox">
      <el-checkbox-group
        v-model="checkList"
        @change="handleCheckedCitiesChange"
      >
        <div class="matchbox" v-for="(item, index) in matchList" :key="index">
          <div class="timebox">00:00:00</div>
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
            <div>队伍名称</div>
            <el-checkbox :label="item.id" :key="item.id">{{
              item.name
            }}</el-checkbox>
          </div>
        </div>
      </el-checkbox-group>
    </div>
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
      // 选择组的单人
      selectList: [],
      selectList2: [],
      selectList3: [],
      selectList4: [],
      // diyi
    };
  },
  methods: {
    handleCheckedCitiesChange(val) {
      console.log(val);
    },
    // 选择
    select1(item) {
     // console.log(item, "----------");
      // 循环找到点击的
      for (let i = 0; i < this.matchList.length; i++) {
        for (let j = 0; j < this.matchList[i].palyer.length; j++) {
          if (this.matchList[i].palyer[j].id == item.id) {
            if (item.selected == true) {
              // 如果是已选择的
              this.matchList[i].palyer[j].selected =
                !this.matchList[i].palyer[j].selected;
              var index = this.selectList.indexOf(item.id);
              if (index !== -1) {
                this.selectList.splice(index, 1);
              }
            } else {
              // 如果未选择
              this.matchList[i].palyer[j].selected =
                !this.matchList[i].palyer[j].selected;
              this.selectList.push(item.id);
            }
          }
        }
      }
      console.log(this.selectList,'选择单个成员----')
    },
  },
};
</script>
  
  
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
  color: black !important;
  font-size: 16px;
}
::v-deep .el-checkbox__label{
	padding: 0;
	width: 0;
	font-size: 0;
}
</style>
  <style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  background-color: aqua;
  font-size: 20px;
  position: relative;
}
.titlebox {
  width: 100%;
  height: 80px;
  line-height: 80px;
  border: 1px solid #999;
  font-size: 20px;
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 0 40px;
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
  height: 76%;
  // height: 560px;
  background-color: rgb(12, 94, 12);
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
}
.matchbox {
  width: 350px;
  height: 90%;
  // height: 560px;
  border: 1px solid #999;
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
  width: 50px;
  // height: 50px;
  // background-color: rgb(0, 255, 85);
}
.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border-radius: 50%;
  border: 1px solid green;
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
  height: 70%;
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
  border-bottom: 3px solid #999;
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
  height: 35px;
  line-height: 35px;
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
  width: 86%;
  margin: 0 auto;
  margin-top: 15px;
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
</style>