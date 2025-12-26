<!-- src/components/MatchList.vue -->
<template>
  <div class="main">
    <TeamHeader />
    <VoiceSwitch @checkbox-change="handleCheckboxChange" @screen-click="screenClick" />
    <CommonDialog />
    <slot name="views" :onScreenClick="screenClick"></slot>
    <OperateBox
      :athleteList="athleteList"
      @clear-athlete-list="clearAthleteList"
      @next-group="handleNextGroup"
    />
  </div>
</template>

<script>
import Loading from "./Loading.vue";
import VoiceSwitch from "./VoiceSwitch.vue";
import TeamHeader from "./TeamHeader.vue";
import OperateBox from "./OperateBox.vue";
import CommonDialog from "./CommonDialog.vue";
import websocket from "../utils/websocket";
import { mapState } from "vuex";

export default {
  name: "MatchList",
  components: {
    VoiceSwitch,
    OperateBox,
    TeamHeader,
    CommonDialog,
    Loading,
  },
  computed: {
    ...mapState(["language"]),
    noDataText() {
      return this.language === 1 ? "No Data" : "无数据";
    }
  },
  props: {
    peopleNum: {
      type: Number,
      default: 2, // 默认值为2
    },
    athleteList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      wsMessage: "",
      wsUpdateTimer: null, // 添加防抖定时器
      newTableDta: [], // 初始化空数据
      loading: true, // 用于控制加载状态
      choose: false, // 添加全选状态属性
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

    // 监听自定义事件接收服务端消息
    window.addEventListener("onmessageWS", this.handleWebsocketMessage);

    // 监听窗口大小变化
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    // 移除 websocket 消息监听
    window.removeEventListener("onmessageWS", this.handleWebsocketMessage);
    websocket.close(); // 关闭 websocket 连接
  },

  methods: {
    screenClick() {
      // 通知插槽组件执行方法
      this.$emit("screen-click");
    },
    handleCheckboxChange(checked) {
      // 更新choose属性，同步全选checkbox的状态
      this.choose = checked;
      // 通知父组件checkbox状态已改变
      this.$emit("checkbox-change", checked);
    },

    // 处理全选状态变更
    handleSelectAllChanged(status) {
      // 更新choose属性，控制全选checkbox的状态
      this.choose = status;
    },

    // 修改：通过事件通知父组件清空 athleteList
    clearAthleteList() {
      // 触发事件通知父组件清空 athleteList
      this.$emit("update-athlete-list", []);
    },
    handleNextGroup() {
      this.$emit("next-group");
    },
    // 处理窗口大小变化
    handleResize() {
      // 窗口大小变化时，强制重新渲染以更新字体大小
      this.$forceUpdate();
    },
    // 处理接收到的消息
    handleWebsocketMessage(event) {
      // 清除之前的定时器
      if (this.wsUpdateTimer) {
        clearTimeout(this.wsUpdateTimer);
      } // 防抖处理，避免频繁更新
      this.wsUpdateTimer = setTimeout(() => {
        const data = event.detail.data;

        //console.log("接收到后端消息：", data);

        this.wsMessage = JSON.stringify(data);
        // 初始化数组，无论 data.data 是否存在
        // 检查数据有效性
        if (!data || !data.data) {
          return; // 如果没有有效数据，不处理
        }

        let arr = data.data.map(item => ({ ...item, isEmpty: false }));

        // 只取前几条数据
        arr = arr.slice(0, this.peopleNum);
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

        // 如果数据少于，补充空数据
        if (arr.length < this.peopleNum) {
          while (arr.length < this.peopleNum) {
            const idx = arr.length;
            arr.push({
              groups_id: `empty_${idx + 1}`, // 使用字符串前缀避免与真实数据ID冲突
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
            });
          }
        }
        this.newTableDta = arr;

        // 数据更新后调整字体大小
        // this.$nextTick(() => {
        //   this.adjustGroupNameFontSize();
        // });

        // 触发事件，让父组件可以监听到数据更新
        this.$emit("data-updated", { newTableDta: this.newTableDta });
      }, 100); // 100ms 防抖延迟
    },
  },
};
</script>
<style scoped>
.main {
  width: 100%;
  height: 100%;
  overflow-y: hidden;
  background: url("../assets/PC-beijing.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  font-size: 20px;
}
</style>