<template >
  <MatchList
    @data-updated="handleDataUpdated"
    :peopleNum="peopleNum "
    :athleteList="athleteList"
    @checkbox-change="handleCheckboxChangeInParent"
    @next-group="nextGroup"
  >
    <template #views>
      <div class="contentbox">
        <div class="content">
          <div class="timebox">
            <div class="time">{{ data && data.length > 0 ? data[0].jump_time : '' }}</div>
          </div>
          <div class="matchbox1">
            <div class="markbox" v-if="data && data.length > 0 && data[0].ranking === 1"></div>
            <div class="right1" @click="(e) => toggleCheckbox(1, e)">
              <div class="topbox1">
                <div>
                  <div class="signbox">1</div>
                  <!-- <div
                    class="tipsbox1"
                    v-if="  data && data.length > 0 && data[0].device_online == 1"
                  ></div>
                  <div class="tipsbox2" v-else></div>-->
                </div>
                <div class="numbox_container">
                  <div
                    class="numbox"
                    :style="getAdaptiveNumberBoxStyle(data[0].jump_times)"
                  >{{ data && data.length > 0 ? data[0].jump_times : '' }}</div>
                </div>
              </div>
              <div class="groupbox">
                <div
                  class="box"
                  v-for="(item, index) in data && data.length > 0 ? data[0].members : []"
                  :key="index"
                  :class="
                    index == 0 || index == 1 || index == 4 || index == 5
                      ? 'singleplayer1'
                      : ''
                  "
                >
                  <div class="group">
                    <div>{{ data && data.length > 0 ? item.name : '' }}</div>
                    <p>{{ data && data.length > 0 ? item.jump_times : '' }}</p>
                  </div>
                </div>
              </div>
              <div class="bottombox">
                <div>{{ data && data.length > 0 ?data[0].name:""}}</div>
                <div>
                  <el-checkbox
                    class="large-checkbox"
                    v-model="checked1"
                    @change="(val) => handleCheckedChange(val, data[0].groups_id)"
                  ></el-checkbox>
                </div>
              </div>
            </div>
          </div>
          <div class="vsbox">
            <div class="tipbox"></div>
          </div>
          <div class="matchbox2">
            <div class="markbox2" v-if="data && data.length > 0 && data[1].ranking === 1"></div>
            <div class="right2" @click="(e) => toggleCheckbox(2, e)">
              <div class="topbox2">
                <div class="numbox_container">
                  <div
                    class="numbox"
                    :style="getAdaptiveNumberBoxStyle( data[1].jump_times)"
                  >{{ data && data.length > 0 ? data[1].jump_times : '' }}</div>
                </div>
                <div>
                  <div class="signbox">2</div>
                  <!-- <div
                    class="tipsbox1"
                    v-if="  data && data.length > 1 && data[1].device_online == 1"
                  ></div>
                  <div class="tipsbox2" v-else></div>-->
                </div>
              </div>
              <div class="groupbox">
                <div
                  class="box"
                  v-for="(item, index) in data && data.length > 1 ? data[1].members : []"
                  :key="index"
                  :class="
                    index == 0 || index == 1 || index == 4 || index == 5
                      ? 'singleplayer'
                      : ''
                  "
                >
                  <div class="group">
                    <div>{{ data && data.length > 1 ? item.name : '' }}</div>
                    <p>{{ data && data.length > 1 ? item.jump_times : '' }}</p>
                  </div>
                </div>
              </div>
              <div class="bottombox">
                <div>{{ data && data.length > 1 ? data[1].name : '' }}</div>

                <el-checkbox
                  class="large-checkbox"
                  v-model="checked2"
                  @change="(val) => handleCheckedChange(val, data[1].groups_id)"
                ></el-checkbox>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </MatchList>
</template>
  
  <script>
import { mapGetters } from "vuex";
import MatchList from "../components/MatchList.vue";
import bigScreenManager from "../utils/bigScreenManager";

export default {
  components: {
    MatchList,
  },
  data() {
    return {
      athleteList: [],
      peopleNum: 2,
      voicevalue: true,
      data: [
        { jump_time: "", jump_times: "" },
        { jump_time: "", jump_times: "" },
      ],

      checked1: false,
      checked2: false,
      initialAthleteListLength: 0, // 记录初始全选状态下的athleteList长度
      hasSetDefaultCheckAll: false, // 标记是否已经设置过默认全选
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
  computed: {
    // 获取Vuex中的selectAllStatus状态
    ...mapGetters(["selectAllStatus"]),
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
      await bigScreenManager.createOrShowScreen(this.$router, "groupTwoBigScreen");
      // 发送初始数据
      this.updateBigScreenData();
    },

    // 更新大屏窗口中的数据
    updateBigScreenData() {
      bigScreenManager.sendDataToScreen(
        {
          type: "UPDATE_GROUP_TWO_DATA",
          data: this.data,
        },
        "UPDATE_GROUP_TWO_DATA",
      );
    },

    // 处理来自其他窗口的消息 (浏览器环境)
    handleMessage(event) {
      // 接收大屏窗口请求数据的消息
      if (event.data.type === "REQUEST_GROUP_TWO_DATA") {
        this.updateBigScreenData();
      }
    },
    // 处理来自操作框的下一步事件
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
      // 如果已经设置过默认全选，则不再设置
      if (this.hasSetDefaultCheckAll) {
        //   console.log("已设置过默认全选，跳过设置");
        return;
      }

      //  console.log("尝试设置默认全选，当前数据:", this.data);

      // 检查数据是否已经加载
      if (!this.data || this.data.length < 2) {
        //  console.log("数据尚未加载，跳过默认全选设置");
        return;
      }

      // 检查是否有有效数据（至少有一个非空数据）
      const hasValidData = this.data.some(item => item.groups_id > 0);
      if (!hasValidData) {
        //   console.log("没有有效数据项，跳过默认全选设置");
        return;
      }

      // 设置两个checkbox为选中状态
      this.checked1 = true;
      this.checked2 = true;

      // 将两个groupId添加到athleteList中（避免重复添加）
      const groupId1 = this.data[0].groups_id;
      const groupId2 = this.data[1].groups_id;

      // 清空并重新设置athleteList
      this.athleteList = [];

      if (groupId1 > 0 && !this.athleteList.includes(groupId1)) {
        this.athleteList.push(groupId1);
      }
      if (groupId2 > 0 && !this.athleteList.includes(groupId2)) {
        this.athleteList.push(groupId2);
      }

      // 记录初始全选状态下的athleteList长度
      this.initialAthleteListLength = this.athleteList.length;

      // 更新Vuex中的全选状态
      this.$store.dispatch("setSelectAllStatus", true);

      // 设置标志位，表示已经设置过默认全选
      this.hasSetDefaultCheckAll = true;

      //     console.log("默认全选设置完成:", this.athleteList);
    },

    //表格数据
    handleDataUpdated(data) {
      const newData = data;
      this.data = newData.newTableDta || [];

      // 处理members字段，确保每个项目都有6个members元素
      this.data.forEach(item => {
        if (!item.members) {
          // 如果没有members字段，创建包含6个默认对象的数组
          item.members = Array.from({ length: 6 }, () => ({
            name: "  ",
            jump_times: null,
          }));
        } else if (item.members.length < 6) {
          // 如果members字段存在但不足6个元素，则补充空数据
          const missingCount = 6 - item.members.length;
          const emptyMembers = Array.from({ length: missingCount }, () => ({
            name: " ",
            jump_times: null,
          }));
          item.members = [...item.members, ...emptyMembers];
        } else if (item.members.length > 6) {
          // 如果members字段超过6个元素，则截取前6个
          item.members = item.members.slice(0, 6);
        }
      });

      // 数据加载完成后，隐藏loading
      this.loading = false;

      //  数据更新后设置默认全选状态;
      this.$nextTick(() => {
        this.setDefaultCheckAll();
      });

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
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
      // console.log("athleteList 更新后:", this.athleteList);

      // 检查是否所有项目都被选中，更新全选状态
      // 在teamTwo.vue中，有效数据项数量为2
      const validDataLength = 2;

      // 如果所有有效数据都被选中，则设置全选状态为true
      if (this.athleteList.length === validDataLength) {
        // 当所有有效数据都被选中时，设置Vuex状态为true
        this.$store.dispatch("setSelectAllStatus", true);
        // 同步更新checkbox状态
        this.checked1 = this.data[0] && this.athleteList.includes(this.data[0].groups_id);
        this.checked2 = this.data[1] && this.athleteList.includes(this.data[1].groups_id);
      } else {
        // 当不是所有有效数据都被选中时，设置Vuex状态为false
        this.$store.dispatch("setSelectAllStatus", false);
        // 同步更新checkbox状态
        this.checked1 = this.data[0] && this.athleteList.includes(this.data[0].groups_id);
        this.checked2 = this.data[1] && this.athleteList.includes(this.data[1].groups_id);
      }

      // 标记用户已经操作过选择状态
      if (this.athleteList.length > 0) {
        this.hasSetDefaultCheckAll = true;
      }

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
    //全选
    handleCheckboxChangeInParent(value) {
      // 标记用户已经操作过选择状态
      this.hasSetDefaultCheckAll = true;

      if (value) {
        // 如果是true，则勾选当前页面的所有选择框
        this.checked1 = true;
        this.checked2 = true;

        // 将两个groupId添加到athleteList中（避免重复添加）
        const groupId1 = this.data[0].groups_id;
        const groupId2 = this.data[1].groups_id;

        // 清空并重新设置athleteList，确保数据一致性
        this.athleteList = [];

        if (groupId1 > 0 && !this.athleteList.includes(groupId1)) {
          this.athleteList.push(groupId1);
        }
        if (groupId2 > 0 && !this.athleteList.includes(groupId2)) {
          this.athleteList.push(groupId2);
        }
      } else {
        // 如果是false，则取消勾选当前页面的所有选择框
        this.checked1 = false;
        this.checked2 = false;

        // 清空athleteList
        this.athleteList = [];
      }

      // 更新Vuex中的全选状态
      if (this.athleteList.length === 2) {
        this.$store.dispatch("setSelectAllStatus", true);
      } else {
        this.$store.dispatch("setSelectAllStatus", false);
      }

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
    // 点击right1或right2区域切换对应checkbox状态
    toggleCheckbox(groupNumber, e) {
      // 设置标志位，表示已经设置过默认全选
      this.hasSetDefaultCheckAll = true;
      if (e.target.closest(".large-checkbox")) return;
      if (groupNumber === 1) {
        this.checked1 = !this.checked1;
        this.handleCheckedChange(this.checked1, this.data[0].groups_id);
      } else if (groupNumber === 2) {
        this.checked2 = !this.checked2;
        this.handleCheckedChange(this.checked2, this.data[1].groups_id);
      }

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    }, // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 200; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 180; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 150; // 小屏幕
      } else {
        baseFontSize = 80; // 超小屏幕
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
      adjustedFontSize = Math.max(adjustedFontSize, 80);

      return {
        fontSize: `${adjustedFontSize}px`,
      };
    },
  },
};
</script>
  

<style lang="scss" scoped>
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

.loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  color: white;
  z-index: 9999;
}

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
.markbox2 {
  position: absolute;
  top: -160px;
  right: 0px;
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
  background: linear-gradient(to bottom, rgb(238, 229, 28), rgb(230, 173, 30));
  // background-image:-webkit-linear-gradient(bottom,rgb(240,233,31), rgb(235,175,30),rgb(228,210,41));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);

  font-weight: 900;
  line-height: 1;
  margin: 0 auto;
  text-align: center;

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
.numbox_container {
  width: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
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
.group div {
  font-size: 20px;
  font-weight: 600;
}
.group p {
  font-size: 20px;
  font-weight: 600;
  color: #ffc402;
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
  font-size: 20px;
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