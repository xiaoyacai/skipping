<template>
  <div class="home">
    <div class="home-login">
      <div class="login-png">
        <div class="login-go" @click="goTo">进入比赛</div>
      </div>
    </div>
    <!-- <div class="box" :style="{backgroundColor:this.$store.state.color}"></div>
    <el-button type="primary" @click="change">进入比赛</el-button>
    <div v-for = "(item,index) in afterList" :key="index">
      <count-to :startVal="beforeList[index].num" :endVal="item.num" :duration="duration" class="text"></count-to>
    </div>-->
  </div>
</template>

<script>
// @ is an alias to /src

import countTo from "vue-count-to";
import { getCompetition } from "../api/index";
export default {
  components: {
    countTo,
  },
  data() {
    return {
      routers: "",
      nums: 10,
      beforeList: [
        {
          id: "1",
          num: 10,
        },
        {
          id: "2",
          num: 20,
        },
      ],
      afterList: [
        {
          id: "1",
          num: 20,
        },
        {
          id: "2",
          num: 30,
        },
      ],
      duration: 1000,
      color: "red",
    };
  },
  mounted() {
    this.getInfo();
    // this.initWebSocket();
    // window.addEventListener("onmessageWS", this.getSocketData);
  },
  methods: {
    async getInfo() {
      let res = await getCompetition();
      // console.log(res, "获取比赛信息");

      if (res.competition_set.type === 1) {
        if (res.competition_set.people_num === 2) {
          this.routers = "/teamTwo";
        } else if (res.competition_set.people_num === 4) {
          this.routers = "/teamFour";
        } else if (res.competition_set.people_num === 8) {
          this.routers = "/teamEight";
        } else if (res.competition_set.people_num === 16) {
          this.routers = "/teamSixteen";
        } else if (res.competition_set.people_num === 32) {
          this.routers = "/teamThirtytwo";
        } else if (res.competition_set.people_num === 60) {
          this.routers = "/teamSixty";
        }
      } else if (res.competition_set.type === 2) {
        if (res.competition_set.people_num === 2) {
          this.routers = "/groupTwo";
        } else if (res.competition_set.people_num === 4) {
          this.routers = "/groupFour";
        }
      }
      
      // 根据服务器返回的语言设置更新Vuex中的语言状态
      if (res.competition_set.language !== undefined) {
        this.$store.commit("SET_LANGUAGE", res.competition_set.language);
      }
    },
    goTo() {
      this.initWebSocket();
      // window.addEventListener("onmessageWS", this.getSocketData);
      // console.log(this.routers, "路由");

      try {
        if (this.routers) {
          this.$router.push(this.routers);
        } else {
          console.error("路由未定义，无法跳转");
          // 可以添加一个提示给用户
          this.$message.error("无法进入比赛，请稍后重试");
        }
      } catch (error) {
        console.error("路由跳转失败:", error);
        // 可以添加错误提示
        this.$message.error("跳转失败，请稍后重试");
      }
    },
    // 创建连接
    async initWebSocket() {
      this.$websocket.initWebSocket();
    },
    getSocketData(res) {
      // console.log(res,'接收信息')
    },

    add() {
      // this.nums = 10 + this.nums
      // console.log(this.nums)
      (this.beforeList = [
        {
          id: "1",
          num: 20,
        },
        {
          id: "2",
          num: 30,
        },
      ]),
        (this.afterList = [
          {
            id: "1",
            num: 30,
          },
          {
            id: "2",
            num: 40,
          },
        ]);
    },
    change() {
      // this.$store.commit('SET_COLOR','green')
      // 默认没有数据时显示8 单人页面
      this.$router.push("/teamSixty");
    },
    toLine() {
      this.initWebSocket();
    },
    toMessage() {
      let str = "我发消息了";
      this.$websocket.sendWebsocket(str);
    },
    // 断开连接
    closeSocket() {
      this.$$websocket.close();
    },
  },
};
</script>
<style scoped lang="scss">
.home {
  width: 100vw;
  height: 100vh;
  position: relative;
  font-size: 30px;
}
.home-login {
  width: 100vw;
  height: 100vh;

  // top: 50%;
  // left: 50%;
  // // background-color: aqua;
  // transform: translate(-50%, -50%);
}
.login-png {
  position: relative;
  width: 100%;
  height: 100%;
  background: url("../assets/home.jpg");
  background-size: 100% 100%;
}
.login-go {
  left: 50%;
  transform: translateX(-50%);
  position: absolute;
  bottom: 25%;
  width: 180px;
  height: 60px;
  line-height: 60px;
  border: 1px solid #ffd700;
  text-align: center;
  margin: 0 auto;
  color: #ffd700;
  cursor: pointer;
}
.box {
  width: 300px;
  height: 300px;
}
.text {
  // color:red
  -webkit-text-stroke: 1px rgb(247, 93, 3);
  text-stroke: 1px rgb(247, 93, 3);

  /* 其他样式 */
  background: linear-gradient(to right, rgb(238, 229, 28), rgb(230, 173, 30));
  color: transparent;
  -webkit-background-clip: text;
  // color: rgb(236, 17, 17);
  font-size: 90px;
  font-weight: bold;
}
</style>
