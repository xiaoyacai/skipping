<template>
  <MatchList
    :peopleNum="16"
    @data-updated="handleDataUpdated"
    :athleteList="athleteList"
    @checkbox-change="handleCheckboxChangeInParent"
    @next-group="nextGroup"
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
import { mapGetters } from "vuex";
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
    // 设置默认全选状态
    setDefaultCheckAll() {
      // 如果已经设置过默认全选或者用户已经有操作过选择状态，则不再设置
      if (this.hasSetDefaultCheckAll) {
        //  //console.log("已设置过默认全选或用户已有操作，跳过设置");
        return;
      }

      ///  //console.log("尝试设置默认全选，当前数据:", this.data);

      // 检查数据是否已经加载
      if (!this.data || this.data.length === 0) {
        // //console.log("数据尚未加载，跳过默认全选设置");
        return;
      }

      // 过滤出非空数据项
      const validItems = this.data.filter(item => !item.isEmpty);
      // //console.log("有效数据项:", validItems);

      // 如果没有有效数据，也跳过设置
      if (validItems.length === 0) {
        //   //console.log("没有有效数据项，跳过默认全选设置");
        return;
      }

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
      //  //console.log("默认全选设置完成:", this.checkList);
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
    },

    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 16; i++) {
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
    }, // 新增方法：点击matchbox时切换对应的checkbox状态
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
      // 数据更新后设置默认全选状态
      this.setDefaultCheckAll();
      //  //console.log(this.data)

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
    handleCheckedCitiesChange() {
      this.$nextTick(() => {
        this.athleteList = (this.checkList || []).map(item => Number(item));
        //console.log("athleteList 更新后:", this.athleteList);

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

        // 只有当athleteList有内容时才标记用户已经操作过选择状态
        // 这样可以确保在首次加载时仍可以设置默认全选
        if (this.athleteList.length > 0) {
          this.hasSetDefaultCheckAll = true;
        }
      });

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },

    // 在大屏上展示内容
    async showOnBigScreen() {
      // 使用全局大屏管理器创建或显示大屏
      await bigScreenManager.createOrShowScreen(this.$router, "teamSixteenBigScreen");
      // 发送初始数据
      this.updateBigScreenData();
    },

    // 更新大屏窗口中的数据
    updateBigScreenData() {
      // 添加调试日志
      //console.log('主屏准备发送数据到副屏:', {
      //   type: "UPDATE_TEAM_SIXTEEN_DATA",
      //   data: this.data,
      // });

      bigScreenManager.sendDataToScreen(
        {
          type: "UPDATE_TEAM_SIXTEEN_DATA",
          data: this.data,
        },
        "UPDATE_TEAM_SIXTEEN_DATA",
      );
    },

    // 处理来自其他窗口的消息 (浏览器环境)
    handleMessage(event) {
      // 接收大屏窗口请求数据的消息
      if (event.data.type === "REQUEST_TEAM_SIXTEEN_DATA") {
        this.updateBigScreenData();
      }
    },

    // 处理来自操作框的下一步事件
    nextGroup() {
      //console.log("下一步");

      // 强制重置标志位，确保每次都执行默认全选设置
      this.hasSetDefaultCheckAll = false;

      // 清空当前选择，强制重新设置
      this.checkList.splice(0);

      // 使用nextTick确保在DOM更新后执行
      this.$nextTick(() => {
        //console.log("准备设置默认全选");
        this.setDefaultCheckAll();

        // 再次使用nextTick确保在DOM更新后触发change事件
        this.$nextTick(() => {
          this.handleCheckedCitiesChange();
          //console.log("nextGroup中触发change事件完成");
        });
      });
    },
  },
};
</script>
<style scoped>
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