<template>
  <div class="main">
    <div class="mainbox">
      <TeamHeader />

      <VoiceSwitch @checkbox-change="handleCheckboxChange" />
      <CommonDialog />
      <div class="contentbox">
        <el-checkbox-group v-model="checkList" @change="handleCheckedCitiesChange">
          <div class="matchbox" v-for="(item, index) in matchList" :key="index">
            <div class="substancebox">
              <div class="timebox">{{ item.jump_time }}</div>
              <div class="cla_box">
                <div>{{ item.cal }}</div>
              </div>
              <div class="statusbox">
                <div class="signbox">{{ index + 1 }}</div>
                <div class="tipsbox1" v-if="item.online == 1"></div>
                <!-- <div class="tipsbox2" v-else></div> -->
              </div>
              <div class="rankingbox">
                <div :class="item.rankingClass">
                  <div class="rankingtext" v-if="item.ranking >= 4">{{ item.ranking }}</div>
                </div>
              </div>
              <div class="center_box" @click="toggleCheckbox(item.groups_id)">
                <div class="viewbox">
                  <div
                    class="numbox"
                    :style="getAdaptiveNumberBoxStyle(item.jump_times)"
                  >{{ item.jump_times }}</div>
                  <div class="name_img">
                    <div class="namebox">{{ item.name }}</div>
                    <div class="imgbox">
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
                      <!-- 小人图片 -->
                    </div>
                  </div>
                </div>
              </div>
              <div class="checkView">
                <div class="group_box">
                  <div class="group-name" :ref="`groupName${index}`">{{ item.group_name }}</div>
                  <!-- <el-checkbox :label="item.user_id" :key="item.user_id">51212</el-checkbox> -->
                  <el-checkbox :label="item.groups_id" :key="item.groups_id">{{ item.name }}</el-checkbox>
                </div>
              </div>
            </div>
          </div>
        </el-checkbox-group>
      </div>
      <OperateBox :athleteList="athleteList" @next-group="nextGroup" />
    </div>
  </div>
</template>

<script>
import VoiceSwitch from "../components/VoiceSwitch.vue";
import TeamHeader from "../components/TeamHeader.vue";
import OperateBox from "../components/OperateBox.vue";
import CommonDialog from "../components/CommonDialog.vue";
import { watchTextSize } from "../utils/fontSizeUtils";
import websocket from "../utils/websocket";
import { mapState } from "vuex";
import bigScreenManager from "../utils/bigScreenManager";
export default {
  components: {
    VoiceSwitch,
    OperateBox,
    TeamHeader,
    CommonDialog,
  },
  computed: {
    ...mapState(["language"]),
  },
  directives: {
    throttle: {
      inserted: (el, binding, vnode) => {
        let timer = null; // 定义一个定时器变量
        el.addEventListener("click", () => {
          // 监听点击事件
          if (timer) return; // 如果定时器存在，则不执行下面的代码，防止重复触发
          timer = setTimeout(() => {
            // 设置定时器，延迟执行操作
            binding.value(); // 执行绑定的方法
            clearTimeout(timer); // 清除定时器，防止多次触发时重复计时
            timer = null; // 重置定时器变量为null，以便下次点击可以重新设置定时器
          }, 1000); // 防抖时间为1000毫秒，可根据需要调整时间或使用节流时间间隔设置方式。注意：这里实际上是节流，如果想实现防抖效果需要将setTimeout放在函数最开始的位置。
        });
      },
    },
  },
  data() {
    return {
      groupName: "",
      matchList: this.createEmptyData(), // 初始化空数据
      checkList: [],
      wsUpdateTimer: null, // 添加防抖定时器
      athleteList: [], // 用于存储处理后的索引，并传递给子组件
      jumpState: false,
      // 添加防抖定时器
      fontAdjustTimer: null,
      // 记录已调整过的组名
      adjustedGroupNames: new Set(),
      // 添加标志位，控制默认全选只执行一次
      hasSetDefaultCheckAll: false,
    };
  },

  mounted() {
    // 只在未连接时初始化 WebSocket
    const status = websocket.getStatus();
    // status: 0=正在连接, 1=已连接, 2=正在关闭, 3=已关闭, undefined=未初始化
    if (status !== 1 && status !== 0) {
      websocket.initWebSocket();
    }

    // 监听自定义事件接收服务端消息
    window.addEventListener("onmessageWS", this.handleWebsocketMessage);

    // 监听窗口大小变化
    window.addEventListener("resize", this.handleResize);

    // 初始化时设置默认全选状态
    this.$nextTick(() => {
      // 等待DOM更新完成后设置默认全选
      this.setDefaultCheckAll();
    });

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
      await bigScreenManager.createOrShowScreen(this.$router, "teamEightBigScreen");
      // 发送初始数据
      this.updateBigScreenData();
    },

    // 更新大屏窗口中的数据
    updateBigScreenData() {
      bigScreenManager.sendDataToScreen(
        {
          type: "UPDATE_TEAM_EIGHT_DATA",
          data: this.matchList,
        },
        "UPDATE_TEAM_EIGHT_DATA",
      );
    },

    // 处理来自其他窗口的消息 (浏览器环境)
    handleMessage(event) {
      // 接收大屏窗口请求数据的消息
      if (event.data.type === "REQUEST_TEAM_EIGHT_DATA") {
        this.updateBigScreenData();
      }
    },

    // 设置默认全选状态
    setDefaultCheckAll() {
      // 如果已经设置过默认全选，则不再设置
      if (this.hasSetDefaultCheckAll) {
        // console.log("已设置过默认全选，跳过设置");
        return;
      }

      // console.log("尝试设置默认全选，当前数据:", this.matchList);

      // 检查数据是否已经加载
      if (!this.matchList || this.matchList.length === 0) {
        // console.log("数据尚未加载，跳过默认全选设置");
        return;
      }

      // 过滤出非空数据项
      const validItems = this.matchList.filter(item => !item.isEmpty);
      // console.log("有效数据项:", validItems);

      // 如果没有有效数据，也跳过设置
      if (validItems.length === 0) {
        // console.log("没有有效数据项，跳过默认全选设置");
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

      // console.log("默认全选设置完成:", this.checkList);
    },

    //全选
    handleCheckboxChange(value) {
      // 标记用户已经操作过选择状态
      this.hasSetDefaultCheckAll = true;

      if (value) {
        // 如果是true，勾选所有checkbox并将groupID存入athleteList
        this.checkList = this.matchList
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
      const item = this.matchList.find(dataItem => dataItem.groups_id === groupId);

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
      for (let i = 0; i < 8; i++) {
        emptyData.push({
          groups_id: `empty_${i + 1}`, // 使用字符串标识空数据项，避免与真实数据ID冲突
          name: this.language == 1 ? "No Date" : "无数据",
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

    // 获取自适应数字框样式（根据屏幕大小和数字长度）
    getAdaptiveNumberBoxStyle(jumpTimes) {
      // 获取屏幕宽度
      const screenWidth = window.innerWidth;

      // 根据屏幕宽度计算基础字体大小
      let baseFontSize;
      if (screenWidth >= 1920) {
        baseFontSize = 154; // 大屏幕
      } else if (screenWidth >= 1366) {
        baseFontSize = 120; // 中等屏幕
      } else if (screenWidth >= 1024) {
        baseFontSize = 70; // 小屏幕
      } else {
        baseFontSize = 60; // 超小屏幕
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
          this.matchList.forEach((item, index) => {
            const refName = `groupName${index}`;
            const elements = this.$refs[refName];
            // 确保拿到 DOM 元素
            const element = Array.isArray(elements) ? elements[0] : elements;

            if (element && item.group_name) {
              // 重置字体大小以获取准确的 scrollWidth
              const initialSize = 24;
              element.style.fontSize = `${initialSize}px`;

              // 获取容器可视宽度和内容实际宽度
              const clientWidth = element.clientWidth;
              const scrollWidth = element.scrollWidth;

              // 如果内容宽度超过容器宽度
              if (scrollWidth > clientWidth) {
                // 计算缩放比例，预留一点 buffer (0.95)
                const ratio = (clientWidth / scrollWidth) * 0.95;
                let newSize = Math.floor(initialSize * ratio);

                // 限制最小字号
                newSize = Math.max(newSize, 12);
                element.style.fontSize = `${newSize}px`;
              }
            }
          });
        });
      }, 100); // 100ms 防抖延迟
    },

    // 处理接收到的消息 - 已合并 getSocketData 的逻辑

    handleWebsocketMessage(event) {
      // 清除之前的定时器
      if (this.wsUpdateTimer) {
        clearTimeout(this.wsUpdateTimer);
      } // 防抖处理，避免频繁更新
      this.wsUpdateTimer = setTimeout(() => {
        const data = event.detail.data;

        //console.log("接收到后端消息：", data);

        this.wsMessage = JSON.stringify(data);

        // 检查数据有效性
        if (!data || !data.data) {
          return; // 如果没有有效数据，不处理
        }

        let arr = data.data.map(item => ({ ...item, isEmpty: false }));

        // 只取前8条数据
        arr = arr.slice(0, 8);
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

        // 只有在数据确实不足8条时才补充空数据
        if (arr.length < 8) {
          while (arr.length < 8) {
            const idx = arr.length;
            arr.push({
              groups_id: idx + 1,
              name: this.language == 1 ? "No Date" : "无数据",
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
            });
          }
        }

        this.matchList = arr;

        // 数据更新后调整字体大小
        this.$nextTick(() => {
          this.adjustGroupNameFontSize();
          // 设置默认全选状态
          this.setDefaultCheckAll();
        });

        // 同时更新大屏窗口中的数据
        this.updateBigScreenData();
      }, 100); // 100ms 防抖延迟
    },

    goTomusic() {
      this.$router.push("/musicSet");
    },

    getSocketData(res) {
      if (res.detail.data.type == 0) {
        this.matchList = res.detail.data.data;
        this.gametime = res.detail.data.gametime;
        this.groupname = res.detail.data.groupname;
      }
      // 开始按钮
      if (res.detail.data.type == 1) {
        this.button_name = res.detail.data.button_name;
        this.type = res.detail.data.type;
        this.Competition_status = res.detail.data.Competition_status;
      }
      // 错误提示
      if (res.detail.data.type == 404) {
        this.$message.error(res.detail.data.info);
      }
      // 成功提示
      if (res.detail.data.type == 200) {
        this.$message.success(res.detail.data.info);
      }
    },
    handleCheckedCitiesChange() {
      this.$nextTick(() => {
        this.athleteList = (this.checkList || []).map(item => Number(item));
        console.log("athleteList 更新后:", this.athleteList);

        // 检测athleteList的长度与data的长度是否不同
        // 过滤掉空数据项，只计算有效数据的长度
        const validDataLength = this.matchList.filter(item => !item.isEmpty).length;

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

        // 同时更新大屏窗口中的数据
        this.updateBigScreenData();
      });
    },

    closeSocket() {
      this.$websocket.close();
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
  background-color: #553888;
  border: none;
}
</style>
<style scoped>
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
  top: 4px !important;
  width: 6px !important;
  height: 10px !important;
}

::v-deep .el-checkbox-group {
  width: 100%;
  height: 100%;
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

::v-deep .el-checkbox__inner {
  width: 22px !important;
  /* 调大宽度 */
  height: 22px !important;
  /* 调大高度 */
  background-color: rgb(74, 53, 132) !important;
  /* 未选中时的背景色 */

  border: none !important;
  /* 去掉边框 */
  box-shadow: none !important;
}

/* ::v-deep .custom-switch .el-switch__core .el-switch__button {
  width: 28px !important;
  height: 28px !important;
  top: 0px !important;
  left: 0px !important;
  background: #fff !important;
  box-shadow: none !important;
  border: none !important;
  transition: left 0.3s;
} */

::v-deep .custom-switch.is-checked .el-switch__core .el-switch__button {
  left: 28px !important;
  /* 圆点移到右侧，等于开关宽度减去按钮宽度 */
  background: #fff !important;
}
</style>
<style lang="scss" scoped>
@import "../style/common.scss";

.main {
  width: 100%;
  max-height: 100vh;

  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  font-size: 20px;
}

.mainbox {
  width: 100%;
  max-height: 100vh;
  font-size: 20px;
  color: white;
  overflow-y: hidden;
  position: relative;
}

.contentbox {
  width: 83%;
  height: 76%;
  // height: 600px;
  margin: 50px auto 0px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.matchbox {
  width: 370px;
  // height: 320px;
  height: 47%;
  display: flex;
  flex-direction: column;
  position: relative;
}

.timebox {
  font-family: "Digital-7", monospace;
  /* 数字字体 */
  letter-spacing: 5px;
  /* 数字间距 */

  display: inline-block;

  z-index: 20;
  width: 100%;
  // height: 65px;
  line-height: 55px;
  text-align: center;
  color: white;
  font-size: 44px;
  font-weight: bold;
  //  background: url("../assets/timeIcon1.png");
  // background-repeat: no-repeat;
  // background-size: 100% 100%;
}

.substancebox {
  flex: 1;
  background: url("../assets/PC-8rendi.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: relative;
  box-sizing: border-box;
  position: relative;
}

.cla_box {
  position: absolute;
  top: 18%;
  font-size: 24px;
  font-weight: bold;
  color: #cbb4e7;
  width: 100%;
  text-align: center;
}

.statusbox {
  width: 50px;
  // height: 50px;
  // background-color: rgb(0, 255, 85);
  margin-left: 30px;
  margin-top: 10px;
}

.signbox {
  width: 40px;
  height: 40px;
  line-height: 40px;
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
  width: 15px;
  height: 15px;
  background-color: rgb(0, 255, 85);
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.tipsbox2 {
  width: 15px;
  height: 15px;
  background-color: #999;
  border-radius: 50%;
  margin: 0 auto;
  margin-top: 6px;
}

.name_img {
  display: flex;
  height: 20%;
  width: 100%;
  flex: 1;
  position: relative;
}

.center_box {
  position: absolute;
  width: 100%;
  top: 20%;
  height: calc(100% - 40%);
  cursor: pointer;
}

.rankingbox {
  position: absolute;
  /* right: 10px; */
  top: 60%;
  left: 5%;
  width: 120px;
  height: 110px;
  line-height: 80px;
  text-align: center;
  // background-color: aqua;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}

.rankingtext {
  font-size: 54px;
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
  transform: translateY(5px);
}

.viewbox {
  width: 80%;
  height: 100%;
  /* 你可以根据实际需要调整 */
  position: relative;
  margin: 0 auto;
  padding-top: 10px;
  display: block;
}

.imgbox {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 65px;
  height: 100px;
  z-index: 1;
}

.imgContainer {
  width: 65px;
  height: 100px;
  margin-right: 0;
}

.gray-img {
  filter: grayscale(1);
  /* 可选：让图片更亮一点 */
  /* filter: grayscale(1) brightness(1.1); */
}

.numbox {
  // flex: 1;
  width: 100%;
  max-width: 300px;
  /* 添加最大宽度限制 */
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  height: 80%;
  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-weight: bold;
  overflow: hidden;
  /* 防止文字溢出 */
  white-space: nowrap;
  /* 防止换行 */

  /* 响应式最大宽度 */
  @media (max-width: 1366px) {
    max-width: 250px;
  }

  @media (max-width: 1024px) {
    max-width: 200px;
  }

  @media (max-width: 768px) {
    max-width: 150px;
  }
}

.namebox {
  position: absolute;
  left: 0;
  bottom: 10px;
  width: 100%;
  text-align: center;
  font-size: 30px;
  font-weight: bold;
  color: rgb(221, 221, 231);
  z-index: 2;
}

.checkView {
  line-height: 40px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  bottom: 6%;
}

.group_box {
  width: 70%;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.group-name {
  color: #19e6ff;
  /* 亮蓝色 */
  font-weight: 500;
  /* 加粗 */
  letter-spacing: 2px;
  /* 字间距适当 */
  font-family: "Microsoft YaHei", "Arial", sans-serif;
  /* max-width: 90%; */
  flex: 1;
  width: 0; /* 关键：让flex item能正确收缩 */
  overflow: hidden;
  white-space: nowrap;
  font-size: 24px; /* 默认字号 */
}
</style>