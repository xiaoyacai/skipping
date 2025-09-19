import Vue from "vue";
import VueRouter from "vue-router";
import Home from "../views/Home.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },

  // 设置
  {
    path: "/install",
    name: "install",
    component: () => import("../views/install.vue"),
    meta: {
      noCache: true, // 不缓存该组件
    },
  },
  // 音乐设置
  {
    path: "/musicSet",
    name: "musicSet",
    component: () => import("../views/musicSet.vue"),
  },
  //比赛表格
  {
    path: "/competeTeamTbale",
    name: "competeTeamTbale",
    component: () => import("../views/competeTeamTable.vue"),
  },

  // 两人团体赛(单个)
  {
    path: "/teamTwo",
    name: "teamTwo",
    component: () => import("../views/teamTwo.vue"),
  },
  // 两人团体赛大屏显示
  {
    path: "/teamTwoBigScreen",
    name: "teamTwoBigScreen",
    component: () => import("../views/TeamTwoBigScreen.vue"),
  },
  // 四人团体赛(单个)
  {
    path: "/teamFour",
    name: "teamFour",
    component: () => import("../views/teamFour.vue"),
  },
  // 四人团体赛大屏显示
  {
    path: "/teamFourBigScreen",
    name: "teamFourBigScreen",
    component: () => import("../views/TeamFourBigScreen.vue"),
  },
  // 八人团体赛(单个)
  {
    path: "/teamEight",
    name: "teamEight",
    component: () => import("../views/teamEight.vue"),
  },
  // 八人团体赛大屏显示
  {
    path: "/teamEightBigScreen",
    name: "teamEightBigScreen",
    component: () => import("../views/TeamEightBigScreen.vue"),
  },
  // 十六人团体赛(单个)
  {
    path: "/teamSixteen",
    name: "teamSixteen",
    component: () => import("../views/teamSixteen.vue"),
  },
  // 16人团体赛大屏显示
  {
    path: "/teamSixteenBigScreen",
    name: "teamSixteenBigScreen",
    component: () => import("../views/TeamSixteenBigScreen.vue"),
  },
  // 三十二人团体赛(单个)
  {
    path: "/teamThirtytwo",
    name: "teamThirtytwo",
    component: () => import("../views/teamThirtytwo.vue"),
  },
  // 三十二人团体赛大屏显示
  {
    path: "/teamThirtytwoBigScreen",
    name: "teamThirtytwoBigScreen",
    component: () => import("../views/TeamThirtytwoBigScreen.vue"),
  },
  // 六十四人团体赛(单个)
  {
    path: "/teamSixty",
    name: "teamSixty",
    component: () => import("../views/teamSixty.vue"),
  },
  // 六十四人团体赛大屏显示
  {
    path: "/teamSixtyBigScreen",
    name: "teamSixtyBigScreen",
    component: () => import("../views/TeamSixtyBigScreen.vue"),
  },
  // 4人小组赛
  {
    path: "/groupFour",
    name: "groupFour",
    component: () => import("../views/groupFour.vue"),
  },
  // 2人小组赛
  {
    path: "/groupTwo",
    name: "groupTwo",
    component: () => import("../views/groupTwo.vue"),
  },
  // 两人团体赛(组)
  {
    path: "/groupTwo",
    name: "groupTwo",
    component: () => import("../views/groupTwo.vue"),
  },
  // 两人团体赛大屏显示
  {
    path: "/groupTwoBigScreen",
    name: "groupTwoBigScreen",
    component: () => import("../views/GroupTwoBigScreen.vue"),
  },
  // 四人团体赛(组)
  {
    path: "/groupFour",
    name: "groupFour",
    component: () => import("../views/groupFour.vue"),
  },
  // 四人团体赛大屏显示
  {
    path: "/groupFourBigScreen",
    name: "groupFourBigScreen",
    component: () => import("../views/GroupFourBigScreen.vue"),
  },
];

const router = new VueRouter({
  mode: "hash",
  routes,
});

// 全局路由守卫
router.beforeEach((to, from, next) => {
  // 如果目标路由是install页面，确保组件重新初始化
  if (to.name === "install") {
    // 可以在这里添加一些全局的处理逻辑
    // console.log("进入install页面");
  }
  next();
});

export default router;
