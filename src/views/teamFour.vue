<template>
  <div class="main">
    <TeamHeader />

    <Loading v-if="loading" />
    <div class="mainbox" v-else>
      <VoiceSwitch @checkbox-change="handleCheckboxChange" />
      <CommonDialog />
      <div class="contentbox">
        <el-checkbox-group v-model="checkList" @change="handleCheckedCitiesChange">
          <div class="matchbox" v-for="(item, index) in newTableDta" :key="index">
            <div class="timebox">
              <div>{{ item.jump_time }}</div>
              <div class="kalulibox"></div>
            </div>
            <div class="substancebox">
              <div class="cla_box">
                <div>{{ item.cal }}</div>
              </div>

              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
              </div>
              <div class="rankingbox">
                <div :class="item.rankingClass">
                  <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
                </div>
              </div>
              <div class="viewbox" @click="toggleCheckbox(item.groups_id)">
                <div
                  class="numbox"
                  :style="getAdaptiveNumberBoxStyle(item.jump_times)"
                >{{ item.jump_times }}</div>
                <div :class="['namebox', item.device_online === 0 ? 'offline' : '']">
                  <div class="imgbox">
                    <div class="nameinfo">{{ item.name }}</div>
                    <!-- 静态图片 -->
                    <img
                      class="imgContainer"
                      :class="{ 'gray-img': item.device_online === 0 }"
                      v-if="item.status !== 'running' || item.device_online === 0"
                      :src="require(`../assets/staticChild${(index % 4) + 1}.png`)"
                    />
                    <!-- 动态图片 -->
                    <img
                      class="imgContainer"
                      :class="{ 'gray-img': item.device_online === 0 }"
                      v-if="item.status === 'running' && item.device_online === 1"
                      :src="require(`../assets/childIcon${(index % 4) + 1}.gif`)"
                    />
                  </div>
                </div>
              </div>
              <div class="checkView">
                <div class="group-name" :ref="`groupName${index}`">{{ item.group_name }}</div>
                <el-checkbox :label="item.groups_id" :key="item.groups_id">
                  {{
                  item.name
                  }}
                </el-checkbox>
              </div>
            </div>
          </div>
        </el-checkbox-group>
      </div>

      <OperateBox :athleteList="athleteList" @next-group="handleNextGroup" />
    </div>
  </div>
</template>

<script>
import Loading from "../components/Loading.vue";
import VoiceSwitch from "../components/VoiceSwitch.vue";
import TeamHeader from "../components/TeamHeader.vue";
import OperateBox from "../components/OperateBox.vue";
import websocket from "../utils/websocket";
import CommonDialog from "../components/CommonDialog.vue";
import { getDynamicFontSize, watchTextSize, createVueTextWatcher } from "../utils/fontSizeUtils";
import { mapState } from "vuex";
import bigScreenManager from "../utils/bigScreenManager";

export default {
  components: {
    Loading,
    VoiceSwitch,
    TeamHeader,
    OperateBox,
    CommonDialog,
  },
  computed: {
    ...mapState(["language"]),
  },
  data() {
    return {
      athleteList: [], // 用于存储处理后的索引，并传递给子组件
      // 选择的组
      checkList: [], // 确保这是一个响应式的数组
      wsUpdateTimer: null, // 添加防抖定时器
      newTableDta: this.createEmptyData(), // 初始化空数据
      loading: true,
      wsMessage: "", // websocket消息内容
      // 添加标志位，控制默认全选只执行一次
      hasSetDefaultCheckAll: false,
      // 添加防抖定时器
      fontAdjustTimer: null,
      // 记录已调整过的组名
      adjustedGroupNames: new Set(),
    };
  },
  mounted() {
    this.loading = false; // 直接关闭 loading

    // 只在未连接时初始化 WebSocket
    const status = websocket.getStatus();
    // status: 0=正在连接, 1=已连接, 2=正在关闭, 3=已关闭, undefined=未初始化
    if (status !== 1 && status !== 0) {
      websocket.initWebSocket();
    }

    // 初始化时设置默认全选状态
    this.$nextTick(() => {
      // 等待DOM更新完成后设置默认全选
      //console.log("组件挂载完成，准备设置默认全选");
      // 强制重置标志位
      this.hasSetDefaultCheckAll = false;
      this.setDefaultCheckAll();
      //console.log("默认全选设置完成，当前checkList:", this.checkList);
    });

    // 监听自定义事件接收服务端消息
    window.addEventListener("onmessageWS", this.handleWebsocketMessage);

    // 监听窗口大小变化
    window.addEventListener("resize", this.handleResize);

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
    // 清理定时器
    if (this.fontAdjustTimer) {
      clearTimeout(this.fontAdjustTimer);
    }

    // 移除窗口大小变化监听
    window.removeEventListener("resize", this.handleResize);

    // 离开页面前取消监听 & 关闭连接
    window.removeEventListener("onmessageWS", this.handleWebsocketMessage);
    websocket.close();

    // 清理事件监听器
    window.removeEventListener("message", this.handleMessage);

    // 注意：不再在组件销毁时关闭大屏窗口
    // 大屏窗口的生命周期由全局管理器控制
  },
  methods: {
    // 在大屏上展示内容
    async showOnBigScreen() {
      // 使用全局大屏管理器创建或显示大屏
      await bigScreenManager.createOrShowScreen(this.$router, "teamFourBigScreen");
      // 发送初始数据
      this.updateBigScreenData();
    },

    // 更新大屏窗口中的数据
    updateBigScreenData() {
      bigScreenManager.sendDataToScreen(
        {
          type: "UPDATE_TEAM_FOUR_DATA",
          data: this.newTableDta,
        },
        "UPDATE_TEAM_FOUR_DATA",
      );
    },

    // 处理来自其他窗口的消息 (浏览器环境)
    handleMessage(event) {
      // 接收大屏窗口请求数据的消息
      if (event.data.type === "REQUEST_TEAM_FOUR_DATA") {
        this.updateBigScreenData();
      }
    },
    handleNextGroup() {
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
          //console.log("handleNextGroup中触发change事件完成");
        });
      });
    },
    // 设置默认全选状态
    setDefaultCheckAll() {
      // 如果已经设置过默认全选或者用户已经有操作过选择状态，则不再设置
      if (this.hasSetDefaultCheckAll) {
        return;
      }

      // 检查数据是否已经加载
      if (!this.newTableDta || this.newTableDta.length === 0) {
        //console.log("数据尚未加载，跳过默认全选设置");
        return;
      }

      // 过滤出非空数据项
      const validItems = this.newTableDta.filter(item => !item.isEmpty);
      //console.log("有效数据项:", validItems);

      // 如果没有有效数据，也跳过设置
      if (validItems.length === 0) {
        //console.log("没有有效数据项，跳过默认全选设置");
        return;
      }

      // 清空checkList并重新填充，确保触发响应式更新
      this.checkList.splice(0, this.checkList.length);
      validItems.forEach(item => {
        this.checkList.push(item.groups_id);
      });

      //console.log("设置checkList:", this.checkList);

      // 更新athleteList
      this.athleteList = [...this.checkList];
      //console.log("设置athleteList:", this.athleteList);

      // 更新Vuex中的全选状态
      if (validItems.length > 0) {
        this.$store.dispatch("setSelectAllStatus", true);
        //console.log("已更新Vuex全选状态为true");
      }

      // 设置标志位，表示已经设置过默认全选
      this.hasSetDefaultCheckAll = true;
      //console.log("默认全选设置完成:", this.checkList);

      // 强制更新视图
      this.$forceUpdate();

      // 确保在DOM更新后触发change事件
      this.$nextTick(() => {
        this.handleCheckedCitiesChange();
        //console.log("手动触发change事件完成");
      });
    },
    //全选
    handleCheckboxChange(value) {
      // 设置标志位，表示已经设置过默认全选
      this.hasSetDefaultCheckAll = true;
      if (value) {
        // 如果是true，勾选所有checkbox并将groupID存入athleteList
        this.checkList = this.newTableDta
          .filter(item => !item.isEmpty) // 只选择非空数据
          .map(item => item.groups_id);
      } else {
        // 如果是false，取消所有checkbox并清空athleteList
        this.checkList = [];
      }
      // 更新athleteList
      this.handleCheckedCitiesChange();
    },
    // 新增方法：点击matchbox时切换对应的checkbox状态
    toggleCheckbox(groupId) {
      // 标记用户已经操作过选择状态
      this.hasSetDefaultCheckAll = true;

      // 查找对应的数据项
      const item = this.newTableDta.find(dataItem => dataItem.groups_id === groupId);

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
    // 创建空数据的方法
    createEmptyData() {
      const emptyData = [];
      for (let i = 0; i < 4; i++) {
        emptyData.push({
          groups_id: `empty_${i + 1}`, // 使用字符串标识空数据项，避免与真实数据ID冲突
          name: this.$store.state.language === 1 ? "No Data" : "无数据",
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

    // 添加动态字体大小方法
    getDynamicFontSize,

    // 监听文字大小的方法
    watchTextSize,
    createVueTextWatcher,

    // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 240; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 160; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 120; // 小屏幕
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

    // 处理窗口大小变化
    handleResize() {
      // 窗口大小变化时，强制重新渲染以更新字体大小
      this.$forceUpdate();
    },

    // 调整group-name字体大小（带防抖）
    adjustGroupNameFontSize() {
      // 清除之前的定时器
      if (this.fontAdjustTimer) {
        clearTimeout(this.fontAdjustTimer);
      }

      // 设置新的定时器，防抖处理
      this.fontAdjustTimer = setTimeout(() => {
        this.$nextTick(() => {
          this.newTableDta.forEach((item, index) => {
            const refName = `groupName${index}`;
            const element = this.$refs[refName];

            // 处理元素可能是数组的情况
            let targetElement = element;
            if (Array.isArray(element)) {
              targetElement = element[0]; // 取第一个元素
            }

            // 检查是否已经调整过这个组名，避免重复调整
            const groupKey = `${index}-${item.group_name}`;
            if (targetElement && item.group_name && item.group_name.trim() !== "" && !this.adjustedGroupNames.has(groupKey)) {
              try {
                watchTextSize(targetElement, {
                  initialSize: 26,
                  minSize: 8,
                  step: 1,
                  widthThreshold: 100, // 当文字宽度超过100%时开始缩小字体
                  text: item.group_name,
                });
                // 记录已调整过的组名
                this.adjustedGroupNames.add(groupKey);
              } catch (error) {
                console.warn(`Failed to adjust font size for ${refName}:`, error);
              }
            }
          });
        });
      }, 100); // 100ms 防抖延迟
    },

    // 处理接收到的消息

    handleWebsocketMessage(event) {
      // 清除之前的定时器
      if (this.wsUpdateTimer) {
        clearTimeout(this.wsUpdateTimer);
      }
      // 防抖处理，避免频繁更新
      this.wsUpdateTimer = setTimeout(() => {
        const data = event.detail.data;

        // //console.log("接收到后端消息：", data.error);

        this.wsMessage = JSON.stringify(data);

        // 检查数据有效性
        if (!data || !data.data) {
          return; // 如果没有有效数据，不处理
        }

        let arr = data.data.map(item => ({ ...item, isEmpty: false }));

        // 只取前4条数据
        arr = arr.slice(0, 4);
        arr = arr.map(item => {
          // 处理cal字段：保留两位小数
          if (item.cal !== undefined && item.cal !== null) {
            item.cal = parseFloat(item.cal).toFixed(2);
          }

          // 处理jump_time字段：毫秒转换为分:秒:毫秒格式
          if (item.jump_time !== undefined && item.jump_time !== null && item.jump_time !== 0) {
            const totalMilliseconds = parseInt(item.jump_time);
            const minutes = Math.floor(totalMilliseconds / (1000 * 60));
            const seconds = Math.floor((totalMilliseconds % (1000 * 60)) / 1000);
            const milliseconds = Math.floor((totalMilliseconds % 1000) / 10); // 取毫秒的前两位

            item.jump_time = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${milliseconds.toString().padStart(2, "0")}`;
          } else {
            item.jump_time = "00:00.00";
          }
          // 新增：根据 ranking 设置 class
          let ranking = Number(item.ranking);

          if (ranking === 1) {
            item.rankingClass = "ranking1";
          } else if (ranking === 2) {
            item.rankingClass = "ranking2";
          } else if (ranking === 3) {
            item.rankingClass = "ranking3";
          } else if (ranking >= 4) {
            item.rankingClass = "ranking4";
          }
          return item;
        });

        // 只有在数据确实不足4条时才补充空数据
        if (arr.length < 4) {
          while (arr.length < 4) {
            const idx = arr.length;
            arr.push({
              groups_id: idx + 1,
              name: this.$store.state.language === 1 ? "No Data" : "无数据",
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
        }

        this.newTableDta = arr;

        // 数据更新后调整字体大小
        this.$nextTick(() => {
          this.adjustGroupNameFontSize();
          this.setDefaultCheckAll();
        });

        // 同时更新大屏窗口中的数据
        this.updateBigScreenData();
      }, 100); // 100ms 防抖延迟
    },

    handleCheckedCitiesChange() {
      this.$nextTick(() => {
        this.athleteList = (this.checkList || []).map(item => Number(item));
        //console.log("athleteList 更新后:", this.athleteList);

        // 检测athleteList的长度与data的长度是否不同
        // 过滤掉空数据项，只计算有效数据的长度
        const validDataLength = this.newTableDta.filter(item => !item.isEmpty).length;
        //console.log("有效数据长度:", validDataLength, "当前选中数量:", this.athleteList.length);

        // 如果所有有效数据都被选中，则设置全选状态为true
        if (this.athleteList.length === validDataLength && validDataLength > 0) {
          // 当所有有效数据都被选中时，设置Vuex状态为true
          this.$store.dispatch("setSelectAllStatus", true);
          //console.log("所有有效数据已选中，设置全选状态为true");
        } else {
          // 当不是所有有效数据都被选中时，设置Vuex状态为false
          this.$store.dispatch("setSelectAllStatus", false);
          //console.log("部分数据选中，设置全选状态为false");
        }

        // 只有当athleteList有内容时才标记用户已经操作过选择状态
        // 这样可以确保在首次加载时仍可以设置默认全选
        if (this.athleteList.length > 0) {
          this.hasSetDefaultCheckAll = true;
        }

        // 同时更新大屏窗口中的数据
        this.updateBigScreenData();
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
  background-color: rgb(160, 130, 243) !important;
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

.listbox {
  width: 160px;
  height: 55px;
  // background-color: aqua;
  display: flex;
  justify-content: space-between;
  float: right;
  position: absolute;
  top: 30px;
  right: 30px;
}

.voiceText {
  margin-right: 10px;
}

.contentbox {
  width: 86%;
  // height: 76%;
  height: 76%;
  // height: 560px;
  // background-color: rgb(12, 94, 12);
  margin: 50px auto 0;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
}

.matchbox {
  width: 390px;
  height: 98%;
  // height: 560px;
  // border: 1px solid #999;
  display: flex;
  flex-direction: column;
  // background-color: aqua;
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

.kalulibox {
  margin-top: -10px;
  color: rgb(241, 178, 178);
}

.substancebox {
  flex: 1;
  // background: url("../assets/PC-icon7.png");
  background: url("../assets/four-icon1.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding-top: 50px;
  box-sizing: border-box;
  position: relative;
  height: calc(100% - 20%);
  /* 减去标题栏高度 */
}

.cla_box {
  position: absolute;
  top: 10px;
  font-size: 32px;
  font-weight: bold;
  color: #cbb4e7;
  width: 100%;
  text-align: center;
}

.rankingbox {
  position: absolute;
  /* right: 10px; */
  top: 3%;
  right: 2%;
  width: 160px;
  height: 150px;
  line-height: 80px;
  text-align: center;
  // background-color: aqua;
  border-radius: 50%;
  z-index: 99;
}

.rankingtext {
  font-size: 72px;
  font-family: "Arial Black", "Impact", "Arial", sans-serif;
  font-weight: bold;
  letter-spacing: 2px;
  color: #e6f7ff;
  background: linear-gradient(to bottom, #96c5d4 0%, #184859 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  border-radius: 10px;

  filter: drop-shadow(0 0 8px #b8e0f9);

  /* 1px黑色描边 */
  -webkit-text-stroke: 1px #326f85;
  text-stroke: 1px #326f85;
  /* 非标准，部分浏览器支持 */

  /* 兼容性补充：text-shadow 也保留 */
  text-shadow: 0 0 8px #6fa3c7, 0 0px 2px #fff, 0 4px 12px #3a5a6c;

  /* 向上移动文字 */
  transform: translateY(20px);
}

.ranking1 {
  width: 100%;
  height: 100%;
  background: url("../assets/PC-icon28.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.ranking2 {
  width: 100%;
  height: 100%;
  background: url("../assets/PC-icon29.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.ranking3 {
  width: 100%;
  height: 100%;
  background: url("../assets/PC-icon30.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.ranking4 {
  width: 100%;
  height: 100%;
  background: url("../assets/PC-icon31.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.statusbox {
  width: 50px;
  // height: 50px;
  // background-color: rgb(0, 255, 85);
  margin-left: 30px;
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
  cursor: pointer;
  width: 100%;
  height: 80%;
  display: flex;
  flex-direction: column;
  // justify-content: center;
  align-items: center;
  // border-bottom: 3px solid #999;
}

.numbox {
  flex: 1;
  width: 100%;
  max-width: 350px;
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 2px rgb(247, 93, 3);
  text-stroke: 2px rgb(247, 93, 3);
  height: calc(100% - 50%);
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  font-weight: bold;
  overflow: hidden;
  white-space: nowrap;

  /* 响应式最大宽度 */
  @media (max-width: 1366px) {
    max-width: 300px;
  }

  @media (max-width: 1024px) {
    max-width: 250px;
  }

  @media (max-width: 768px) {
    max-width: 200px;
  }
}

.namebox {
  // width:86%;
  width: 230px;
  height: 45%;
  margin: 0 auto;
  // padding-bottom: 50px;
  border-bottom: 4px solid rgb(209, 204, 226);
  // background-color: burlywood;
  background: url("../assets/PC-icon8.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.imgbox {
  width: 200px;
  height: 100%;
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  // background: url('../assets/PC-icon8.png');
  // background-repeat: no-repeat;
  // background-size: 100% 100%;
}

.imgContainer {
  width: 60px;
  height: auto;
}

.nameinfo {
  margin-top: 10px;
  font-size: 40px;
  color: white;
  font-weight: bold;
  text-align: center;
}

// .testbox{
//   width:100%;
//   height: 30px;
// }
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
  width: 64%;
  /* height:20%; */
  line-height: 50px;
  margin: 0 auto;
  margin-top: 5px;
  // border-top: 3px solid #999
}

.group-name {
  color: #19e6ff;
  /* 亮蓝色 */

  /* 字号大一些，可根据实际调整 */
  font-weight: 500;
  /* 加粗 */
  letter-spacing: 2px;
  /* 字间距适当 */
  font-family: "Microsoft YaHei", "Arial", sans-serif;
  white-space: nowrap;

  max-width: 90%;
}

.musicbox {
  width: 300px;
  height: 65px;
  background: url("../assets/PC-icon17.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.music {
  width: 280px;
  height: 55px;
  margin: auto;
  margin-top: 6px;
  background: url("../assets/PC-icon18.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  display: flex;
}

.mp3box {
  width: 80%;
  height: 52px;
  line-height: 55px;
  color: white;
  text-align: center;
  cursor: pointer;
}

.applybox {
  width: 30px;
  height: 40px;
  margin: auto 0;
  margin-left: 10px;
  display: flex;
  align-items: center;
}

.applybox .el-icon-video-pause,
.applybox .el-icon-video-play,
.applybox .el-icon-setting {
  font-size: 30px;
  color: white;
}

.box {
  width: 200px;
  height: 65px;
  //background-color: aqua;
  background: url("../assets/PC-icon12.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  box-sizing: border-box;
  // display: flex;
  // justify-items: center;
  // align-content: center;
}

.smallbox {
  width: 140px;
  height: 55px;
  line-height: 50px;
  background: url("../assets/overallIcon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin: auto;
  margin-top: 6px;
  text-align: center;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.connectbox {
  width: 320px;
  height: 65px;
  display: flex;
}

.box1 {
  width: 220px;
  height: 65px;
  background: url("../assets/PC-icon14.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  cursor: pointer;
}

.smallbox1 {
  width: 140px;
  height: 55px;
  line-height: 50px;
  background: url("../assets/overallIcon2.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: 6px;
  margin-left: 22px;
  text-align: center;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.specialbox {
  flex: 1;
  height: 90px;
  background: url("../assets/PC-icon16.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: -25px;
  cursor: pointer;
}

.specialbox:hover {
  flex: 1;
  height: 90px;
  background: url("../assets/PC-icon15.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: -25px;
}

.offline {
  filter: grayscale(1);
  opacity: 0.6;
}
</style>