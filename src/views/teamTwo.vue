<template>
  <MatchList
    @data-updated="handleDataUpdated"
    :peopleNum="peopleNum"
    :athleteList="athleteList"
    @checkbox-change="handleCheckboxChangeInParent"
    @next-group="nextGroup"
  >
    <template #views>
      <div class="contentbox">
        <div class="content">
          <div class="timebox">
            <div class="time">{{ data[0].jump_time }}</div>
          </div>
          <div class="markbox" v-if="data[0] && data[0].ranking === 1"></div>
          <div class="markbox2" v-if="data[1] && data[1].ranking === 1"></div>
          <div class="matchbox1" @click="(e) => toggleCheckbox(1, e)">
            <div class="right">
              <div class="topbox">
                <div>
                  <div class="signbox">1</div>
                  <div class="tipsbox1" v-if="data[0].device_online === 1 "></div>
                  <div class="tipsbox2" v-else></div>
                </div>
              </div>
              <div class="num">
                <div
                  class="numbox"
                  :style="getAdaptiveNumberBoxStyle( data[0].jump_times)"
                >{{ data[0].jump_times }}</div>
                <div class="tipsbox">{{ data[0].cal }}</div>
              </div>
              <div class="bottombox">
                <el-checkbox
                  class="large-checkbox"
                  v-model="checked"
                  @change="(val) => handleCheckedChange(val, data[0].groups_id)"
                ></el-checkbox>

                <ScrollText class="marqueebox1" :text="data[0].group_name" :speed="50" />
              </div>
            </div>
            <div class="left">{{ data[0].name }}</div>
          </div>
          <div class="vsbox">
            <div class="tipbox"></div>
          </div>
          <div class="matchbox2" @click="(e) => toggleCheckbox(2, e)">
            <div class="left1">{{ data[1].name }}</div>
            <div class="right">
              <div class="topbox1">
                <div class="mark">
                  <div class="signbox">1</div>
                  <div class="tipsbox1" v-if="data[1].device_online === 1 "></div>
                  <div class="tipsbox2" v-else></div>
                </div>
              </div>
              <div class="num1">
                <div
                  class="numbox"
                  :style="getAdaptiveNumberBoxStyle( data[1].jump_times)"
                >{{ data[1].jump_times }}</div>
                <div class="tipsbox">{{ data[1].cal }}</div>
              </div>
              <div class="bottombox">
                <ScrollText class="marqueebox2" :text="data[1].group_name" :speed="50" />
                <div>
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
      </div>
    </template>
  </MatchList>
</template>

<script>
import MatchList from "../components/MatchList.vue";
import ScrollText from "../components/ScrollText.vue";
import bigScreenManager from "../utils/bigScreenManager";

export default {
  components: {
    MatchList,
    ScrollText,
  },
  data() {
    return {
      loading: true,
      data: [
        {
          device_online: 0,
          jump_times: 0,
          cal: 0,
          groups_id: "empty_1", // 使用字符串标识空数据项，避免与真实数据ID冲突
          group_name: "",
          name: this.language !== 1 ? "No Date" : "无数据",
          jump_time: 0,
          isEmpty: true,
        },
        {
          device_online: 0,
          jump_times: 0,
          cal: 0,
          groups_id: "empty_2", // 使用字符串标识空数据项，避免与真实数据ID冲突
          group_name: "",
          name: this.language !== 1 ? "No Date" : "无数据",
          jump_time: 0,
          isEmpty: true,
        },
      ],
      peopleNum: 2,
      routers: "/competeTeamTable",

      athleteList: [],
      checked: false,
      checked2: false,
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
        // 在Electron环境中获取显示器信息
        if (window.electronAPI) {
          window.electronAPI
            .getDisplayInfo()
            .then(displayInfo => {
              //console.log('显示器信息:', displayInfo);
            })
            .catch(err => {
              console.error("获取显示器信息失败:", err);
            });
        }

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
      //console.log("开始调用showOnBigScreen方法");

      // 使用全局大屏管理器创建或显示大屏
      await bigScreenManager.createOrShowScreen(this.$router, "teamTwoBigScreen");

      // 发送初始数据
      this.updateBigScreenData();
    },

    // 更新大屏窗口中的数据
    updateBigScreenData() {
      //console.log("updateBigScreenData被调用，当前数据:", this.data);

      // 通过全局大屏管理器发送数据到大屏窗口
      bigScreenManager.sendDataToScreen(
        {
          type: "UPDATE_TEAM_TWO_DATA",
          data: this.data,
        },
        "UPDATE_TEAM_TWO_DATA",
      );
    },

    // 处理来自其他窗口的消息 (浏览器环境)
    handleMessage(event) {
      //console.log("teamTwo.vue接收到消息:", event.data);
      // 接收大屏窗口请求数据的消息
      if (event.data.type === "REQUEST_TEAM_TWO_DATA") {
        //console.log("大屏窗口请求数据，发送当前数据");
        this.updateBigScreenData();
      }
    },
    nextGroup() {
      //console.log("下一步");

      // 强制重置标志位，确保每次都执行默认全选设置
      this.hasSetDefaultCheckAll = false;

      // 清空当前选择，强制重新设置
      // 对于teamTwo，我们需要重置checked和checked2状态
      this.checked = false;
      this.checked2 = false;

      // 使用nextTick确保在DOM更新后执行
      this.$nextTick(() => {
        //console.log("准备设置默认全选");
        this.setDefaultCheckAll();

        // 再次使用nextTick确保在DOM更新后触发change事件
        this.$nextTick(() => {
          // 对于teamTwo，我们需要手动触发更新
          this.handleCheckedChange(this.checked, this.data[0].groups_id);
          this.handleCheckedChange(this.checked2, this.data[1].groups_id);
          //console.log("nextGroup中触发change事件完成");
        });
      });
    },
    // 设置默认全选状态
    setDefaultCheckAll() {
      // 如果已经设置过默认全选，则不再设置
      if (this.hasSetDefaultCheckAll) {
        //   //console.log("已设置过默认全选，跳过设置");
        return;
      }

      //  //console.log("尝试设置默认全选，当前数据:", this.data);

      // 检查数据是否已经加载
      if (!this.data || this.data.length < 2) {
        //  //console.log("数据尚未加载，跳过默认全选设置");
        return;
      }

      // 检查是否有有效数据（至少有一个非空数据）
      const hasValidData = this.data.some(item => !item.isEmpty);
      if (!hasValidData) {
        //   //console.log("没有有效数据项，跳过默认全选设置");
        return;
      }

      // 设置两个checkbox为选中状态
      this.checked = true;
      this.checked2 = true;

      // 将两个groupId添加到athleteList中（避免重复添加）
      const groupId1 = this.data[0].groups_id;
      const groupId2 = this.data[1].groups_id;
      const item1 = this.data[0];
      const item2 = this.data[1];

      // 清空并重新设置athleteList
      this.athleteList = [];

      if (!item1.isEmpty && groupId1 && !this.athleteList.includes(groupId1)) {
        this.athleteList.push(groupId1);
      }
      if (!item2.isEmpty && groupId2 && !this.athleteList.includes(groupId2)) {
        this.athleteList.push(groupId2);
      }

      // 更新Vuex中的全选状态
      this.$store.dispatch("setSelectAllStatus", true);

      // 设置标志位，表示已经设置过默认全选
      this.hasSetDefaultCheckAll = true;

      //     //console.log("默认全选设置完成:", this.athleteList);
    },

    //全选
    handleCheckboxChangeInParent(value) {
      // 标记用户已经操作过选择状态
      this.hasSetDefaultCheckAll = true;

      if (value) {
        // 如果是true，则勾选当前页面的所有选择框
        this.checked = true;
        this.checked2 = true;

        // 将两个groupId添加到athleteList中（避免重复添加）
        const groupId1 = this.data[0].groups_id;
        const groupId2 = this.data[1].groups_id;
        const item1 = this.data[0];
        const item2 = this.data[1];

        // 清空并重新设置athleteList，确保数据一致性
        this.athleteList = [];

        if (!item1.isEmpty && groupId1 && !this.athleteList.includes(groupId1)) {
          this.athleteList.push(groupId1);
        }
        if (!item2.isEmpty && groupId2 && !this.athleteList.includes(groupId2)) {
          this.athleteList.push(groupId2);
        }
      } else {
        // 如果是false，则取消勾选当前页面的所有选择框
        this.checked = false;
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
    },

    // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 200; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 130; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 100; // 小屏幕
      } else {
        baseFontSize = 60; // 超小屏幕
      }

      // 根据数字长度调整字体大小
      const numberStr = String(jumpTimes).replace(/\D/g, "");
      let adjustedFontSize = baseFontSize;

      if (numberStr.length >= 4) {
        adjustedFontSize = baseFontSize * 0.6; // 4位以上数字缩小60%
      } else if (numberStr.length >= 3) {
        adjustedFontSize = baseFontSize * 0.85; // 3位数字缩小40%
      }

      // 确保字体大小不会太小
      adjustedFontSize = Math.max(adjustedFontSize, 60);

      return {
        fontSize: `${adjustedFontSize}px`,
      };
    },
    handleDataUpdated(data) {
      const newData = data;
      // 确保始终有至少两个数据项
      if (newData.newTableDta && Array.isArray(newData.newTableDta) && newData.newTableDta.length >= 2) {
        this.data = newData.newTableDta;
      } else {
        // 如果没有有效数据或数据不足，保持默认值
        // 确保 data 数组始终包含至少两个元素
        if (!this.data || this.data.length < 2) {
          this.data = [
            {
              device_online: 0,
              jump_times: 0,
              cal: 0,
              groups_id: 0,
              group_name: "",
              name: "",
              jump_time: 0,
            },
            {
              device_online: 0,
              jump_times: 0,
              cal: 0,
              groups_id: 0,
              group_name: "",
              name: "",
              jump_time: 0,
            },
          ];
        }
      }
      // 数据加载完成后，隐藏loading
      this.loading = false;

      // 数据更新后设置默认全选状态
      this.$nextTick(() => {
        //   //console.log("数据更新完成，准备设置默认全选");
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
      //console.log("athleteList 更新后:", this.athleteList);

      // 检查是否所有项目都被选中，更新全选状态
      // 在teamTwo.vue中，有效数据项数量为2
      const validDataLength = 2;

      // 如果所有有效数据都被选中，则设置全选状态为true
      if (this.athleteList.length === validDataLength) {
        // 当所有有效数据都被选中时，设置Vuex状态为true
        this.$store.dispatch("setSelectAllStatus", true);
        // 同步更新checkbox状态
        this.checked = this.data[0] && this.athleteList.includes(this.data[0].groups_id);
        this.checked2 = this.data[1] && this.athleteList.includes(this.data[1].groups_id);
      } else {
        // 当不是所有有效数据都被选中时，设置Vuex状态为false
        this.$store.dispatch("setSelectAllStatus", false);
        // 同步更新checkbox状态
        this.checked = this.data[0] && this.athleteList.includes(this.data[0].groups_id);
        this.checked2 = this.data[1] && this.athleteList.includes(this.data[1].groups_id);
      }

      // 标记用户已经操作过选择状态
      if (this.athleteList.length > 0) {
        this.hasSetDefaultCheckAll = true;
      }

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
    toggleCheckbox(groupNumber, e) {
      // 设置标志位，表示已经设置过默认全选
      this.hasSetDefaultCheckAll = true;
      if (e.target.closest(".large-checkbox")) return; // 点击的是checkbox，不做处理

      // 查找对应的数据项
      const item = this.data[groupNumber - 1];

      // 如果是空数据项，不允许选中
      if (item && item.isEmpty) {
        return;
      }

      if (groupNumber === 1) {
        this.checked = !this.checked;
        this.handleCheckedChange(this.checked, this.data[0].groups_id);
      } else if (groupNumber === 2) {
        this.checked2 = !this.checked2;
        this.handleCheckedChange(this.checked2, this.data[1].groups_id);
      }

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
  },
};
</script>


<style lang="scss" scoped>
@import "../style/common.scss";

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

/* 或者更具体的选择框样式 */
.large-checkbox ::v-deep .el-checkbox__inner {
  width: 25px;
  height: 25px;
}

.large-checkbox ::v-deep .el-checkbox__inner::after {
  height: 16px;
  width: 8px;
  left: 8px;
  top: 0px;
}
.marqueebox1 {
  //width:600px;
  margin-left: 20px;
  color: #fff;
}

.marqueebox2 {
  // width:620px;
  margin-right: 20px;
  color: #fff;
}

.contentbox {
  width: 88%;
  // height: 560px;
  // height: 65%;
  // height: 580px;
  margin: 120px auto 40px;
  background: url("../assets/PC-icon11.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  //   display: flex;
  //   justify-content: space-between;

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
  color: #fff;
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */
  width: 40%;
  font-size: 54px;
  font-weight: bold;
  height: 100px;
  line-height: 100px;
  margin: 0 auto;
  text-align: center;
  background: url("../assets/timeIcon1.png") no-repeat center center;
  background-size: 100% 100%;
}

.matchbox1 {
  cursor: pointer;
  // width: 580px;
  width: 620px;
  height: 560px;
  // height: 100%;
  // border: 1px solid #999;
  display: flex;
  background: url("../assets/PC-icon20.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  // background-color: #ff512f;
  box-sizing: border-box;
  // flex-direction: column;
}

.matchbox2 {
  cursor: pointer;
  // width: 580px;
  width: 620px;
  height: 560px;
  // height: 100%;
  background: url("../assets/PC-icon21.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  display: flex;
  // flex-direction: column;
}

.right {
  width: 340px;
  // height: 100%;
  display: flex;
  flex-direction: column;
}

.topbox {
  width: 100%;
  // height: 220px;

  display: flex;
  //   justify-content: space-between;
  position: relative;
  margin: 20px 0 0 20px;
}

.topbox1 {
  // height: 220px;
  width: 100%;
  text-align: right;
}

.mark {
  // width: 50px;
  // float:right;
  // background-color:red;
  // position: absolute;
  // right: 0;
  float: right;
  margin: 20px 20px 0 0px;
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
.num {
  width: 80%;

  margin: auto 0;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  text-align: center;
  height: 220px;
  // background-color: #6e0434;
  margin-left: 80px;
}

.num1 {
  width: 80%;
  margin: auto 0;
  text-align: center;
  height: 220px;
  // background-color: #6e0434;
  margin-right: 80px;
}

.numbox {
  width: 100%;
  height: 85%;
  display: flex;
  justify-content: center;
  align-items: center;
  //   justify-content: center;
  //   align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);

  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 180px;
  font-weight: bold;
  text-align: center;
  line-height: 1;

  text-align: center;
}

.tipsbox {
  width: 100%;
  height: 60px;
  padding-bottom: 15px;
  box-sizing: border-box;
  border-bottom: 5px solid rgb(127, 172, 195);
  color: white;
  font-size: 24px;
  font-weight: bold;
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

.left {
  width: 200px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  margin: 0 auto;
  margin-top: 31%;
  background: url("../assets/PC-icon23.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  color: white;
  font-size: 30px;
  font-weight: bold;
}

.left1 {
  width: 200px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  margin: 0 auto;
  margin-top: 31%;
  background: url("../assets/PC-icon22.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  color: white;
  font-size: 30px;
  font-weight: bold;
}

.vsbox {
  flex: 1;
  height: 560px;
  text-align: center;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
}

.bottombox {
  display: flex;
  width: 70%;
  margin: 0 auto;
  height: 140px;

  display: flex;
  justify-content: space-between;

  //   height: 60px;
  line-height: 90px;
}

.tipbox {
  width: 40px;
  text-align: center;
  height: 40px;
  line-height: 40px;
}
</style>
