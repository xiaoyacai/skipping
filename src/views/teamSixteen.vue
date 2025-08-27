<template>
  <MatchList
    :peopleNum="16"
    @data-updated="handleDataUpdated"
    :athleteList="athleteList"
    @update-athlete-list="handleUpdateAthleteList"
  >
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
              <div class="consumebox">{{ item.cal }}</div>
              <div class="tipsbox2" v-if="item.device_online === 0 "></div>
              <div class="tipsbox1" v-else></div>
            </div>

            <div class="viewbox" @click="toggleCheckbox(item.groups_id)">
              <div
                class="numbox"
                :style="getAdaptiveNumberBoxStyle(item.jump_times)"
              >{{ item.jump_times }}</div>
              <div class="namebox">{{ item.name }}</div>
            </div>
            <div class="checkView">
              <div
                class="group-name"
                :ref="`groupName_${item.groups_id}`"
                :style="{ fontSize: item.groupNameFontSize + 'px' }"
              >{{ item.group_name }}</div>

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
      data: this.createEmptyData(), // 初始化空数据
      athleteList: [],
      checkList: [],
    };
  },

  methods: {
    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 16; i++) {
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
    }, // 新增方法：点击matchbox时切换对应的checkbox状态
    toggleCheckbox(groupId) {
      const index = this.checkList.indexOf(groupId);
      if (index > -1) {
        // 如果已经选中，则取消选中
        this.checkList.splice(index, 1);
      } else {
        // 如果未选中，则选中
        this.checkList.push(groupId);
      }
      // 触发change事件更新athleteList
      this.handleCheckedCitiesChange();
    },
    // 新增：处理 athleteList 更新
    handleUpdateAthleteList(newAthleteList) {
      // 清空 athleteList
      this.athleteList = newAthleteList;
      // 同时清空 checkbox 状态
      this.checkList = [];
    },
    // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 140; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 100; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 80; // 小屏幕
      } else {
        baseFontSize = 60; // 超小屏幕
      }

      // 根据数字长度调整字体大小
      const numberStr = String(jumpTimes).replace(/\D/g, "");
      let adjustedFontSize = baseFontSize;

      if (numberStr.length >= 4) {
        adjustedFontSize = baseFontSize * 0.5; // 4位以上数字缩小60%
      } else if (numberStr.length >= 3) {
        adjustedFontSize = baseFontSize * 0.7; // 3位数字缩小40%
      }

      // 确保字体大小不会太小
      adjustedFontSize = Math.max(adjustedFontSize, 60);

      return {
        fontSize: `${adjustedFontSize}px`,
      };
    },
    // 更新组名字体大小
    updateGroupNameFontSize() {
      this.$nextTick(() => {
        this.data.forEach(item => {
          const element = this.$refs[`groupName_${item.groups_id}`];
          if (element && element[0]) {
            const elementDOM = element[0];
            const parentWidth = elementDOM.parentElement.offsetWidth * 0.8; // 留出checkbox空间
            const parentHeight = 40; // 假设最大高度为20px

            // 设置初始样式
            elementDOM.style.fontSize = "20px";
            elementDOM.style.whiteSpace = "normal";
            elementDOM.style.wordBreak = "break-all";
            // 检查是否超出宽度或高度
            let fontSize = 20;
            while ((elementDOM.scrollWidth > parentWidth || elementDOM.scrollHeight > parentHeight) && fontSize > 12) {
              fontSize -= 1;
              elementDOM.style.fontSize = fontSize + "px";
            }

            // 确保最小字体大小
            fontSize = Math.max(fontSize, 12);
            this.$set(item, "groupNameFontSize", fontSize);
          }
        });
      });
    },
    handleDataUpdated(data) {
      const newData = data;
      this.data = newData.newTableDta || [];
      // 数据加载完成后，隐藏loading
      this.loading = false;

      // 更新字体大小
      this.updateGroupNameFontSize();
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
::v-deep .el-checkbox__inner {
  width: 20px !important;
  /* 调大宽度 */
  height: 20px !important;
  /* 调大高度 */
  background-color: rgb(74, 53, 132) !important;
  /* 未选中时的背景色 */

  border: none !important;
  /* 去掉边框 */
  box-shadow: none !important;
}

::v-deep .el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: rgb(160, 130, 243) !important;
  /* 选中时的颜色（可自定义） */
  border: none !important;
}

::v-deep .el-checkbox__inner::after {
  border-color: #fff !important;
  /* 对勾为白色 */
  left: 7px !important;
  /* 对勾位置适配大尺寸 */
  top: 2px !important;
  width: 6px !important;
  height: 12px !important;
}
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
  background-color: rgb(0, 255, 85);
  border-radius: 50%;
  // margin: auto 0;
  margin-top: 6px;
}
.tipsbox2 {
  width: 15px;
  height: 15px;
  background-color: #999;
  border-radius: 50%;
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
  cursor: pointer;
  width: 100%;
  height: 60%;
  // background-color: burlywood;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
  justify-content: center;
}

.numbox {
  // flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);
  line-height: 130px;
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
  height: 50px;
  width: 90%;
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