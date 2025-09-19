<template>
  <MatchList
    @data-updated="handleDataUpdated"
    :peopleNum="peopleNum "
    :athleteList="athleteList"
    @checkbox-change="handleCheckboxChangeInParent"
    @next-group="nextGroup"
  >
    <template #views>
      <div class="contentbox">
        <el-checkbox-group v-model="checkList" @change="handleCheckedCitiesChange">
          <div class="matchbox" v-for="(item, index) in data" :key="index">
            <div class="timebox">{{ item.jump_time }}</div>

            <div class="substancebox">
              <div class="cla">{{ item.cal }}</div>

              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <!-- <div class="tipsbox1" v-if="item.status == 1"></div>
                <div class="tipsbox2" v-else></div>-->
              </div>

              <div class="viewbox" @click="toggleSelection(item.groups_id, $event)">
                <div class="rankingbox">
                  <div :class="item.rankingClass">
                    <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
                  </div>
                </div>
                <div
                  class="numbox"
                  :style="getAdaptiveNumberBoxStyle(item.jump_times)"
                >{{ item.jump_times }}</div>
                <div class="namebox">
                  <div
                    class="playerbox"
                    v-for="(item, index) in item.members"
                    :key="index"
                    :class="index % 2 == 0 ? 'singleplayer' : ''"
                  >
                    <div class="player">
                      <div>{{ item.name }}</div>
                      <p>{{ item.jump_times }}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="checkView">
                <div class="group-name" :ref="`groupName${index}`">{{ item.name }}</div>
                <el-checkbox :label="item.groups_id" :key="item.groups_id" />
              </div>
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
      voicevalue: true,
      data: this.createEmptyData(),
      // 选择的组
      checkList: [],
      athleteList: [],
      peopleNum: 4,
      hasSetDefaultCheckAll: false, // 标记是否已经设置过默认全选状态
      adjustedGroupNames: new Set(), // 用于记录已经调整过字体大小的组名
      fontAdjustTimer: null, // 字体调整防抖定时器
      hasAdjustedFontSize: false, // 标记是否已经执行过字体调整
    };
  },
  mounted() {
    // 初始化时设置默认全选状态
    this.$nextTick(() => {
      // 等待DOM更新完成后设置默认全选
      this.setDefaultCheckAll();
      // 初次调整字体大小
      this.adjustGroupNameFontSize();
    });

    // 监听来自大屏窗口的请求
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
      await bigScreenManager.createOrShowScreen(this.$router, "groupFourBigScreen");
      // 发送初始数据
      this.updateBigScreenData();
    },

    // 更新大屏窗口中的数据
    updateBigScreenData() {
      bigScreenManager.sendDataToScreen(
        {
          type: "UPDATE_GROUP_FOUR_DATA",
          data: this.data,
        },
        "UPDATE_GROUP_FOUR_DATA",
      );
    },

    // 处理来自其他窗口的消息 (浏览器环境)
    handleMessage(event) {
      // 接收大屏窗口请求数据的消息
      if (event.data.type === "REQUEST_GROUP_FOUR_DATA") {
        this.updateBigScreenData();
      }
    },
    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 4; i++) {
        emptyData.push({
          groups_id: i + 1,

          group_name: "",
          jump_time: "00:00.00",
          cal: 0,
          status: "",
          device_online: 0,
          jump_times: 0,
          project: "",
          number: 0,
          list: [],
          members: [
            { name: "", jump_times: null },
            { name: "", jump_times: null },
            { name: "", jump_times: null },
            { name: "", jump_times: null },
            { name: "", jump_times: null },
            { name: "", jump_times: null },
          ],
          isEmpty: true,
          ranking: 0,
          rankingClass: "",
        });
      }
      return emptyData;
    },
    // 跳转到大屏显示
    goToBigScreen() {
      // 打开新窗口并进入全屏模式
      this.$router.push("/groupFourBigScreen");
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
        //  console.log("已设置过默认全选或用户已有操作，跳过设置");
        return;
      }

      ///  console.log("尝试设置默认全选，当前数据:", this.data);

      // 检查数据是否已经加载
      if (!this.data || this.data.length === 0) {
        // console.log("数据尚未加载，跳过默认全选设置");
        return;
      }

      // 过滤出非空数据项
      const validItems = this.data.filter(item => !item.isEmpty);
      // console.log("有效数据项:", validItems);

      // 如果没有有效数据，也跳过设置
      if (validItems.length === 0) {
        //   console.log("没有有效数据项，跳过默认全选设置");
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
      //  console.log("默认全选设置完成:", this.checkList);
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

      // 数据更新后设置默认全选状态
      this.$nextTick(() => {
        this.adjustGroupNameFontSize();
        this.setDefaultCheckAll();
      });

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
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

    // 更新选中
    handleCheckedCitiesChange() {
      this.hasSetDefaultCheckAll = true;

      this.athleteList = (this.checkList || []).map(item => Number(item));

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

      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },
    // 点击viewbox区域切换选择状态
    toggleSelection(groupId, event) {
      this.hasSetDefaultCheckAll = true;
      // 阻止事件冒泡
      event.stopPropagation();

      const index = this.checkList.indexOf(groupId);
      if (index > -1) {
        // 如果已选中，则取消选中
        this.checkList.splice(index, 1);
      } else {
        // 如果未选中，则选中
        this.checkList.push(groupId);
      }

      // 触发change事件以更新athleteList
      this.handleCheckedCitiesChange();
      // 同时更新大屏窗口中的数据
      this.updateBigScreenData();
    },

    // 自定义字体大小调整方法，确保文字宽度不超过容器的指定百分比
    adjustTextSizeToContainer(element, text, maxWidthPercent) {
      // 检查元素是否存在
      if (!element) {
        console.warn("Element is not defined");
        return;
      }

      // 检查父元素是否存在
      if (!element.parentElement) {
        console.warn("Parent element is not defined");
        return;
      }

      // 设置文字内容
      if (text) {
        element.textContent = text;
      }

      // 获取容器宽度
      const containerWidth = element.parentElement.offsetWidth;

      // 检查容器宽度是否有效
      if (!containerWidth || containerWidth <= 0) {
        console.warn("Container width is not valid:", containerWidth);
        return;
      }

      // 计算最大允许宽度 (提高到80%以允许更大的显示空间)
      const maxWidth = containerWidth * (maxWidthPercent / 100);

      // 初始字体大小 (增加初始字体大小到30px)
      let fontSize = 22; // 初始字体大小
      element.style.fontSize = `${fontSize}px`;

      // 强制重排以确保获取正确的scrollWidth
      element.offsetHeight;

      // 添加调试信息
      //  console.log(`Text: ${text}, Container width: ${containerWidth}, Max width: ${maxWidth}, Initial scrollWidth: ${element.scrollWidth}`);

      // 如果文字宽度已经超过最大允许宽度，则逐步减小字体
      while (element.scrollWidth > maxWidth && fontSize > 10) {
        // 最小字体大小为10
        fontSize--;
        element.style.fontSize = `${fontSize}px`;

        // 强制重排以确保获取正确的scrollWidth
        element.offsetHeight;

        // 添加调试信息
        //     console.log(`Adjusted font size to ${fontSize}px, scrollWidth: ${element.scrollWidth}, maxWidth: ${maxWidth}`);
      }

      //   console.log(`Final font size for "${text}": ${fontSize}px`);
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
        baseFontSize = 160; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 140; // 小屏幕
      } else {
        baseFontSize = 60; // 超小屏幕
      }

      // 根据数字长度调整字体大小
      const numberStr = String(jumpTimes).replace(/\D/g, "");
      let adjustedFontSize = baseFontSize;

      if (numberStr.length >= 4) {
        adjustedFontSize = baseFontSize * 0.6; // 4位以上数字缩小10%
      } else if (numberStr.length >= 3) {
        adjustedFontSize = baseFontSize * 0.8; // 3位数字放大10%
      }

      // 确保字体大小不会太小
      adjustedFontSize = Math.max(adjustedFontSize, 60);

      return {
        fontSize: `${adjustedFontSize}px`,
      };
    },

    // 调整group-name字体大小（带防抖）
    adjustGroupNameFontSize() {
      // 如果已经执行过字体调整，则不再执行
      if (this.hasAdjustedFontSize) {
        // console.log('字体已调整过，跳过本次调整');
        return;
      }

      // 清除之前的定时器
      if (this.fontAdjustTimer) {
        clearTimeout(this.fontAdjustTimer);
      }

      // 设置新的定时器，防抖处理
      this.fontAdjustTimer = setTimeout(() => {
        this.$nextTick(() => {
          // console.log('执行字体调整');
          // 确保数据存在且不为空
          if (!this.data || this.data.length === 0) {
            return;
          }

          this.data.forEach((item, index) => {
            const refName = `groupName${index}`;
            const element = this.$refs[refName];

            // 检查元素是否存在
            if (!element) {
              // console.warn(`Element with ref '${refName}' not found`);
              return;
            }

            // 处理元素可能是数组的情况
            let targetElement = element;
            if (Array.isArray(element)) {
              targetElement = element[0]; // 取第一个元素
            }

            // 检查元素和文本是否存在且不为空
            if (targetElement && item.name && item.name.trim() !== "") {
              try {
                // 设置不换行样式，但不显示省略号
                targetElement.style.whiteSpace = "nowrap";
                targetElement.style.overflow = "visible";

                // 自定义字体大小调整逻辑 (将宽度百分比从50增加到80)
                this.adjustTextSizeToContainer(targetElement, item.name, 80);
              } catch (error) {
                console.warn(`Failed to adjust font size for ${refName}:`, error);
              }
            }
          });

          // 标记已经执行过字体调整
          this.hasAdjustedFontSize = true;
          // console.log('字体调整完成，设置标志位为true');
        });
      }, 100); // 100ms 防抖延迟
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
  height: calc(100% - 80px);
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
  position: absolute;
  left: 20px;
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
  height: 88%;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
}
.rankingbox {
  position: absolute;
  /* right: 10px; */
  top: -5%;
  right: 0;
  width: 160px;
  height: 150px;
  line-height: 80px;
  text-align: center;
  // background-color: aqua;
  border-radius: 50%;
  z-index: 99;
}
.rankingtext {
  font-size: 78px;
  transform: translateY(20px);
}
.numbox {
  flex: 1;
  height: 40%;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);
  margin-top: 20px;
  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-weight: bold;
}

.namebox {
  width: 86%;
  height: 55%;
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
.player div {
  font-size: 20px;
  font-weight: 600;
}
.player p {
  font-size: 20px;
  font-weight: 600;
  color: #ffc402;
}
.activePlayer {
  border: 1px solid #fff;
}

.checkView {
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 75%;
  height: 8%;
  line-height: 50px;
  margin: 0 auto;
  // margin-top: 15px;
  // border-top: 3px solid #999
}

.group-name {
  color: #19e6ff;
  /* 亮蓝色 */
  font-size: 22px;
  /* 字号大一些，可根据实际调整 */
  font-weight: 500;
  white-space: nowrap; /* 不换行 */
  display: inline-block; /* 必须，避免被flex撑开 */
  max-width: 80%; /* 避免无限撑开 */
  /* 加粗 */
  letter-spacing: 2px;
  /* 字间距适当 */
  font-family: "Microsoft YaHei", "Arial", sans-serif;
}
</style>