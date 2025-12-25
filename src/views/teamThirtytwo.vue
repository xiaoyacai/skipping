<template>
  <MatchList :peopleNum="32" @data-updated="handleDataUpdated" :athleteList="athleteList"
    @checkbox-change="handleCheckboxChangeInParent" @next-group="nextGroup">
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
              <el-checkbox :label="item.groups_id" :key="item.groups_id" @click.stop></el-checkbox>
              <div class="calbox">{{ item.cal }}</div>
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.device_online === 1"></div>
                <div class="tipsbox2" v-else></div>
              </div>
            </div>
            <div class="viewbox" @click="toggleCheckbox(item.groups_id)">
              <div class="numbox" :style="getAdaptiveNumberBoxStyle(item.jump_times)">{{ item.jump_times }}</div>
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
import bigScreenManager from "../utils/bigScreenManager";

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
      // 添加标志位，控制默认全选只执行一次
      hasSetDefaultCheckAll: false,
    };
  },

  mounted() {
    // 监听来自大屏窗口的请求 (浏览器环境)
    window.addEventListener("message", this.handleMessage);

    // 页面加载完成后自动打开大屏显示
    this.$nextTick(() => {
      // 延迟一点时间确保页面完全加载
      setTimeout(() => {
        this.showOnBigScreen();
      }, 500);
    });
  },
  beforeDestroy() {
    // 清理事件监听器
    window.removeEventListener("message", this.handleMessage);

    // 注意：不再在组件销毁时关闭大屏窗口
    // 大屏窗口的生命周期由全局管理器控制
  },
  methods: {
    // 在大屏上展示内容
    async showOnBigScreen() {
      // 使用全局大屏管理器创建或显示大屏
      await bigScreenManager.createOrShowScreen(this.$router, "teamThirtytwoBigScreen");
      // 发送初始数据
      this.updateBigScreenData();
    },

    // 更新大屏窗口中的数据
    updateBigScreenData() {
      bigScreenManager.sendDataToScreen(
        {
          type: "UPDATE_TEAM_THIRTYTWO_DATA",
          data: this.data,
          time: this.time, // 同时发送time值
        },
        "UPDATE_TEAM_THIRTYTWO_DATA",
      );
    },

    // 处理来自其他窗口的消息 (浏览器环境)
    handleMessage(event) {
      // 接收大屏窗口请求数据的消息
      if (event.data.type === "REQUEST_TEAM_THIRTYTWO_DATA") {
        this.updateBigScreenData();
      }
    },
    // 处理来自操作框的下一步事件
    nextGroup() {
      // 强制重置标志位，确保每次都执行默认全选设置
      this.hasSetDefaultCheckAll = false;

      // 使用新数组替换原数组，确保触发响应式更新
      this.checkList = [];

      // 使用nextTick确保在DOM更新后执行
      this.$nextTick(() => {
        this.setDefaultCheckAll();

        // 再次使用nextTick确保在DOM更新后触发change事件
        this.$nextTick(() => {
          this.handleCheckedCitiesChange();

          // 强制更新组件
          this.$forceUpdate();
        });
      });
    },
    // 设置默认全选状态
    setDefaultCheckAll() {
      // 如果已经设置过默认全选或者用户已经有操作过选择状态，则不再设置
      if (this.hasSetDefaultCheckAll) {
        return;
      }

      // 过滤出非空数据项
      const validItems = this.data.filter(item => !item.isEmpty);

      // 将所有有效项的groups_id添加到checkList中
      this.checkList = validItems.map(item => item.groups_id);

      // 更新athleteList
      this.athleteList = [...this.checkList];

      // 更新Vuex中的全选状态
      if (validItems.length > 0) {
        this.$store.dispatch("setSelectAllStatus", true);
      }

      // 设置标志位，表示已经设置过默认全选
      this.hasSetDefaultCheckAll = true;

      // console.log("默认全选设置完成:", this.checkList);
    },

    //全选
    handleCheckboxChangeInParent(value) {
      // 标记用户已经操作过选择状态
      this.hasSetDefaultCheckAll = true;

      if (value) {
        // 如果是true，勾选所有checkbox并将groupID存入athleteList
        this.checkList = this.data
          .filter(item => !item.isEmpty) // 只选择非空数据
          .map(item => item.groups_id);
      } else {
        // 如果是false，取消所有checkbox并清空athleteList
        this.checkList = [];
      }
      // 更新athleteList
      this.handleCheckedCitiesChange();

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 32; i++) {
        emptyData.push({
          groups_id: `empty_${i + 1}`, // 使用字符串标识空数据项，避免与真实数据ID冲突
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

    // 从选中的运动员数据中更新时间
    updateTimeFromSelectedAthletes() {
      if (this.athleteList.length === 0) {
        this.time = 0;
        return;
      }

      // 获取第一个被选中的运动员的groups_id
      const firstSelectedId = this.athleteList[0];

      // 在data中找到对应的运动员数据
      const selectedAthlete = this.data.find(item => item.groups_id === firstSelectedId);

      // 更新时间
      if (selectedAthlete && selectedAthlete.jump_time) {
        this.time = selectedAthlete.jump_time;
      } else {
        this.time = 0;
      }
    },

    // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 100; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 80; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 60; // 小屏幕
      } else {
        baseFontSize = 30; // 超小屏幕
      }

      // 根据数字长度调整字体大小
      const numberStr = String(jumpTimes).replace(/\D/g, "");
      let adjustedFontSize = baseFontSize;

      if (numberStr.length >= 4) {
        adjustedFontSize = baseFontSize * 0.8; // 4位以上数字缩小60%
      } else if (numberStr.length >= 3) {
        adjustedFontSize = baseFontSize * 1; // 3位数字缩小40%
      }

      // 确保字体大小不会太小
      adjustedFontSize = Math.max(adjustedFontSize, 20);

      return {
        fontSize: `${adjustedFontSize}px`,
      };
    },
    handleDataUpdated(data) {
      const newData = data;
      this.data = newData.newTableDta || [];
      // 数据加载完成后，隐藏loading
      this.loading = false;
      //  console.log(this.data);

      // 数据更新后设置默认全选状态
      this.$nextTick(() => {
        this.setDefaultCheckAll();
        // 在设置默认全选后更新时间
        this.updateTimeFromSelectedAthletes();
      });

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
    handleCheckedCitiesChange() {
      this.$nextTick(() => {
        this.athleteList = (this.checkList || []).map(item => Number(item));
        console.log("athleteList 更新后:", this.athleteList);

        // 更新时间显示
        this.updateTimeFromSelectedAthletes();

        // 检测athleteList的长度与data的长度是否不同
        // 过滤掉空数据项，只计算有效数据的长度
        const validDataLength = this.data.filter(item => !item.isEmpty).length;

        // 如果所有有效数据都被选中，则设置全选状态为true
        if (this.athleteList.length === validDataLength && validDataLength > 0) {
          // 当所有有效数据都被选中时，设置Vuex状态为true
          this.$store.dispatch("setSelectAllStatus", true);
        } else {
          // 当不是所有有效数据都被选中时，设置Vuex状态为false
          this.$store.dispatch("setSelectAllStatus", false);
        }

        // 标记用户已经操作过选择状态
        this.hasSetDefaultCheckAll = true;

        // 同时更新大屏窗口中的数据
        this.updateBigScreenData();
      });
    },
    // 新增方法：点击matchbox时切换对应的checkbox状态
    toggleCheckbox(groupId) {
      // 标记用户已经操作过选择状态
      this.hasSetDefaultCheckAll = true;

      // 查找对应的数据项
      const item = this.data.find(dataItem => dataItem.groups_id === groupId);

      // 如果是空数据项，不允许选中
      if (item && item.isEmpty) {
        return;
      }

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

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
  },
};
</script>
<style>
.fullscreen-button-container {
  text-align: center;
  margin-bottom: 20px;
}

.fullscreen-button {
  padding: 10px 20px;
  font-size: 18px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.fullscreen-button:hover {
  background-color: #66b1ff;
}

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

::v-deep .el-checkbox__inner {
  width: 20px !important;
  /* 调大宽度 */
  height: 20px !important;
  /* 调大高度 */
  background-color: #aebbeb !important;
  /* 未选中时的背景色 */

  border: none !important;
  /* 去掉边框 */
  box-shadow: none !important;
}

::v-deep .el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: #3a21c7 !important;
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
  font-size: 62px;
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
  padding: 5px 15px 10px;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: relative;
  cursor: pointer; // 添加鼠标指针样式表示可点击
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
  float: right;
  font-size: 18px;
  font-weight: bold;
  color: rgb(221, 221, 231);
}

.viewbox {
  width: 100%;
  height: calc(100% - 35px);
  // background-color: burlywood;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

.depletebox {}

.numbox {
  height: 80%;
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
  height: 30px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  //   line-height: 40px;
  margin: 0 auto;
}

.calbox {
  color: #fff;
  font-weight: bold;
  font-size: 16px;
}

.groupbox {
  font-size: 14px;
  color: #19e6ff;
}

.rankingtext {
  font-size: 36px;
}
</style>