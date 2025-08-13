<!-- src/components/MatchList.vue -->
<template>
  <div class="main">
    <TeamHeader :title="title" :teamNo="teamNo" :groupNames="groupNames" />
    <VoiceSwitch />
    <slot name="views">
      <!-- <VoiceSwitch />
    
      <TeamHeader :title="title" :teamNo="teamNo" :groupNames="groupNames" />
      <OperateBox />

      <CommonDialog />
      <Loading v-if="loading" />-->
    </slot>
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
  },
  props: {
    peopleNum: {
      type: Number,
      default: 2, // 默认值为2
    },
  },
  data() {
    return {
      wsMessage: "",
      title: "",
      teamNo: "",
      groupNames: "",
      newTableDta: [],
      loading: true, // 用于控制加载状态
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
    // 处理窗口大小变化
    handleResize() {
      // 窗口大小变化时，强制重新渲染以更新字体大小
      this.$forceUpdate();
    },
    // 处理接收到的消息
    handleWebsocketMessage(event) {
      const data = event.detail.data;

      //console.log("接收到后端消息：", data);

      this.wsMessage = JSON.stringify(data);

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
        let arr = data.data.map(item => ({ ...item, isEmpty: false }));

        // 只取前4条数据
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
        // 如果数据少于4条，补充空数据
        while (arr.length < this.peopleNum) {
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
        this.newTableDta = arr;

        // 数据更新后调整字体大小
        // this.$nextTick(() => {
        //   this.adjustGroupNameFontSize();
        // });
      }
      // 触发事件，让父组件可以监听到数据更新
      this.$emit("data-updated", { newTableDta: this.newTableDta });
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