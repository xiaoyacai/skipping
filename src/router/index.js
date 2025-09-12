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
  // 2人团体赛比赛表格
  {
    path: "/competeGrouptwo",
    name: "competeGrouptwo",
    component: () => import("../views/competeGrouptwo.vue"),
  },

  // 4人团体赛比赛表格
  {
    path: "/competeGroupfour",
    name: "competeGroupfour",
    component: () => import("../views/competeGroupfour.vue"),
  },

  // 两人团体赛(单个)
  {
    path: "/teamTwo",
    name: "teamTwo",
    component: () => import("../views/teamTwo.vue"),
  },
  // 四人团体赛(单个)
  {
    path: "/teamFour",
    name: "teamFour",
    component: () => import("../views/teamFour.vue"),
  },
  // 八人团体赛(单个)
  {
    path: "/teamEight",
    name: "teamEight",
    component: () => import("../views/teamEight.vue"),
  },
  // 16人团体赛(单个)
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
  // 32人团体赛(单个)
  {
    path: "/teamThirtytwo",
    name: "teamThirtytwo",
    component: () => import("../views/teamThirtytwo.vue"),
  },
  // 60人团体赛(单个)
  {
    path: "/teamSixty",
    name: "teamSixty",
    component: () => import("../views/teamSixty.vue"),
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
    console.log("进入install页面");
  }
  next();
});

export default router;