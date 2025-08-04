<template>
  <div class="main">
    <div class="mainbox">
      <TeamHeader
        @online-status-changed="handleOnlineStatusChange"
        :teamNoText="teamNo"
        :titleText="title"
        :groupNameText="groupNames"
        :routers="routers"
      />
      <VoiceSwitch />
      <CommonDialog :visible.sync="dialogVisible" />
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
                  <div class="rankingtext" v-if="item.ranking >=4">{{ item.ranking }}</div>
                </div>
              </div>
              <div class="center_box">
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
                        v-if="item.status !== 'running'"
                        :src="require(`../assets/staticChild${(index % 4) + 1}.png`)"
                      />
                      <!-- 动态图片 -->
                      <img
                        class="imgContainer"
                        :class="{ 'gray-img': item.device_online === 0 }"
                        v-if="item.status === 'running'"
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
      <OperateBox :athleteList="athleteList" />
    </div>
  </div>
</template>

<script>
import { getMusicList, startMatch, resetMatch } from "../api/index";
import VoiceSwitch from "../components/VoiceSwitch.vue";
import TeamHeader from "../components/TeamHeader.vue";
import OperateBox from "../components/OperateBox.vue";
import websocket from "../utils/websocket";
import CommonDialog from "../components/CommonDialog.vue";
import { getDynamicFontSize, watchTextSize } from "../utils/fontSizeUtils";
import { mapState } from "vuex";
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
      dialogVisible: false, // 初始状态设为 false，等待设备状态确认
      score: 123,
      voicevalue: false,
      teamNo: "",
      title: "",
      groupName: "",
      groupNames: "",
      matchList: [],
      checkList: [],
      athleteList: [], // 用于存储处理后的索引，并传递给子组件
      jumpState: false,

      src: "",
      filename: "",
      isPlay: false,
      startFlag: true,
      gametime: "",

      button_name: "开始",
      type: 0,
      errorInfo: "",
      Competition_status: "",
      rowData: null,
      routers: "/competeTeameight",
      // 添加防抖定时器
      fontAdjustTimer: null,
      // 记录已调整过的组名
      adjustedGroupNames: new Set(),
    };
  },

  mounted() {
    this.getList();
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
  },

  methods: {
    // 获取路由器是否在线
    handleOnlineStatusChange(isOnline) {
      this.dialogVisible = !isOnline; // 设备离线时显示弹框，在线时隐藏弹框
    },
    // 获取数字框的动态样式
    getNumberBoxStyle(jumpTimes) {
      return getDynamicFontSize(jumpTimes, {
        defaultSize: "160px",
        smallSize: "120px",
        threshold: 4,
      });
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
        adjustedFontSize = baseFontSize * 1.1; // 3位数字缩小40%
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
                  initialSize: 24,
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

    // 处理接收到的消息 - 已合并 getSocketData 的逻辑
    handleWebsocketMessage(event) {
      const data = event.detail.data;
      //  console.log("接收到后端消息：", data);
      if (data.competition_set?.name && data.competition_set.name !== this.title) {
        this.title = data.competition_set.name;
      }

      if (data.competitions?.number && data.competitions.number !== this.teamNo) {
        this.teamNo = data.competitions.number;
      }

      if (data.competitions?.project && data.competitions.project !== this.groupNames) {
        this.groupNames = data.competitions.project;
      }

      if (data.data) {
        let arr = data.data.slice(); // 复制一份

        // 处理数据：格式化cal和jump_time字段
        arr = arr.map(item => {
          // 处理cal字段：保留两位小数
          if (item.cal !== undefined && item.cal !== null) {
            item.cal = parseFloat(item.cal).toFixed(2);
          }
          // 处理jump_time字段：毫秒转换为分:秒:毫秒格式
          if (item.jump_time !== undefined && item.jump_time !== null) {
            const totalMilliseconds = item.jump_time;
            const minutes = Math.floor(totalMilliseconds / (1000 * 60));
            const seconds = Math.floor((totalMilliseconds % (1000 * 60)) / 1000);
            const milliseconds = Math.floor((totalMilliseconds % 1000) / 10); // 取毫秒的前两位
            item.jump_time = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${milliseconds.toString().padStart(2, "0")}`;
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

        while (arr.length < 8) {
          arr.push({
            groups_id: arr.length + 1,
            name: this.language == 1 ? "No Date" : "无数据",
            group_name: "",
            jump_time: "00:00.00",
            cal: "0.00",
            device_online: 0,
            status: "finished",
            jump_times: 0,
          });
        }
        this.matchList = arr;

        // 数据更新后调整字体大小
        this.$nextTick(() => {
          this.adjustGroupNameFontSize();
        });
      }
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
        // console.log('athleteList 更新后:', this.athleteList);
      });
    },

    closeSocket() {
      this.$websocket.close();
    },
    // 获取音乐
    async getList() {
      let res = await getMusicList();
      console.log("获取音乐------", res);
      for (let i = 0; i < res.data.data.length; i++) {
        if (res.data.data[i].status == 1) {
          this.filename = res.data.data[i].filename.slice(17);
          this.src = res.data.data[i].filename;

          break;
        }
      }
    },
  },
};
</script>
<style scoped>
.el-checkbox .el-checkbox__inner {
  width: 18px;
  height: 18px;
  background-color: #553888;
  border: none;
}
</style>
<style scoped>
::v-deep .el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: rgb(132, 102, 212) !important;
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

  position: relative;
}

.titlebox {
  width: 100%;
  height: 120px;
  display: flex;
  // justify-content: space-between;
  box-sizing: border-box;
  padding: 0 40px;
  background: url("../assets/installTitle.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.logbox {
  width: 220px;
  height: 60px;
  display: flex;
  float: right;
  position: absolute;
  top: 20px;
  left: 20px;
  background: url("../assets/PC-logo.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.teambox1 {
  width: 220px;
  height: 60px;
  line-height: 70px;

  position: absolute;
  top: 20px;
  left: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}

.teambox2 {
  width: 220px;
  height: 60px;
  line-height: 70px;
  position: absolute;
  top: 20px;
  right: 280px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-weight: bold;
}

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

.list1 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon3.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list1:hover {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-icon4.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list2 {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-shezhi01.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.list2:hover {
  width: 60px;
  height: 45px;
  background: url("../assets/PC-shezhi02.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.contentbox {
  width: 83%;
  height: 76%;
  // height: 600px;
  margin: 50px auto 0;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
}

.matchbox {
  width: 370px;
  // height: 320px;
  height: 47%;
  display: flex;
  flex-direction: column;
  position: relative;
}

@font-face {
  font-family: "Digital-7";
  src: url("../../public/fonts/digital-7.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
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
  text-align: center;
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
  background-color: rgb(0, 219, 239);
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
}
.rankingbox {
  position: absolute;
  /* right: 10px; */
  top: 15%;
  right: 5%;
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
  text-stroke: 1px #326f85; /* 非标准，部分浏览器支持 */

  /* 兼容性补充：text-shadow 也保留 */
  text-shadow: 0 0 8px #6fa3c7, 0 0px 2px #fff, 0 4px 12px #3a5a6c;

  /* 向上移动文字 */
  transform: translateY(5px);
}
.viewbox {
  width: 80%;
  height: 100%; /* 你可以根据实际需要调整 */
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
  max-width: 300px; /* 添加最大宽度限制 */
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
  overflow: hidden; /* 防止文字溢出 */
  white-space: nowrap; /* 防止换行 */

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

.musicbox {
  width: 300px;
  height: 65px;
  // background-color: aqua;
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
  width: 220px;
  height: 52px;
  line-height: 55px;
  color: white;
  text-align: center;
  cursor: pointer;
}

.applybox {
  width: 30px;

  // background-color: aqua;
  margin: auto 0;
  margin-left: 10px;

  .el-icon-video-pause {
    font-size: 30px;
    color: white;
  }

  .el-icon-video-play {
    font-size: 30px;
    color: white;
  }

  .el-icon-setting {
    font-size: 30px;
    color: white;
  }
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
  // background-color: aqua;
  display: flex;
}

.box1 {
  width: 220px;
  height: 65px;
  background: url("../assets/PC-icon14.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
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
}

.specialbox:hover {
  flex: 1;
  height: 90px;
  background: url("../assets/PC-icon15.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  margin-top: -25px;
}

.group-name {
  color: #19e6ff;
  /* 亮蓝色 */
  font-weight: 500;
  /* 加粗 */
  letter-spacing: 2px;
  /* 字间距适当 */
  font-family: "Microsoft YaHei", "Arial", sans-serif;
  max-width: 90%;
  white-space: nowrap;
}
</style>