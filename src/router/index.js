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
  {
    path: "/about",
    name: "About",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/About.vue"),
  },
  {
    path: '/text',
    name: 'Text',
    component: () => import('../views/text.vue')
  },
  // {
  //   path: '/textTwo',
  //   name: 'textTwo',
  //   component: () => import('../views/text1.vue')
  // },
  {
    path: '/calendar',
    name: 'calendar',
    component: () => import('../views/calendar.vue')
  },
  // 设置
  {
    path: '/install',
    name: 'install',
    component: () => import('../views/install.vue'),
    meta: {
      noCache: true // 不缓存该组件
    }
  },
  // 音乐设置
  {
    path: '/musicSet',
    name: 'musicSet',
    component: () => import('../views/musicSet.vue')
  },
  // 2人团体赛比赛表格
  {
    path: '/competeGrouptwo',
    name: 'competeGrouptwo',
    component: () => import('../views/competeGrouptwo.vue')

  },
  // 2人比赛表格
  {
    path: '/competeTeamtwo',
    name: 'competeTeamtwo',
    component: () => import('../views/competeTeamtwo.vue')
  },

  // 4人团体赛比赛表格
  {
    path: '/competeGroupfour',
    name: 'competeGroupfour',
    component: () => import('../views/competeGroupfour.vue')

  },
  // 4人比赛表格
  {
    path: '/competeTeamfour',
    name: 'competeTeamfour',
    component: () => import('../views/competeTeamfour.vue')
  },
  // 8人比赛表格
  {
    path: '/competeTeameight',
    name: 'competeTeameight',
    component: () => import('../views/competeTeameight.vue')
  },

  // 16人比赛场次表格
  {
    path: '/competition',
    name: 'competition',
    component: () => import('../views/competition.vue')
  },
  // 32人比赛场次表格

  {
    path: '/competeTeamthirtytwo',
    name: 'competeTeamthirtytwo',
    component: () => import('../views/competeTeamthirtytwo.vue')
  },
  // 60人比赛表格
  {
    path:'/competeTeamsixty',
    name:'competeTeamsixty',
    component: () => import('../views/competeTeamsixty.vue')
  },

  // 两人团体赛(单个)
  {
    path: '/teamTwo',
    name: 'teamTwo',
    component: () => import('../views/teamTwo.vue')
  },
  // 四人团体赛(单个)
  {
    path: '/teamFour',
    name: 'teamFour',
    component: () => import('../views/teamFour.vue')
  },
  // 八人团体赛(单个)
  {
    path: '/teamEight',
    name: 'teamEight',
    component: () => import('../views/teamEight.vue')
  },
  // 16人团体赛(单个)
  {
    path: '/teamSixteen',
    name: 'teamSixteen',
    component: () => import('../views/teamSixteen.vue')
  },
  // 32人团体赛(单个)
  {
    path: '/teamThirtytwo',
    name: 'teamThirtytwo',
    component: () => import('../views/teamThirtytwo.vue')
  },
  // 60人团体赛(单个)
  {
    path: '/teamSixty',
    name: 'teamSixty',
    component: () => import('../views/teamSixty.vue')
  },
  // 4人小组赛
  {
    path: '/groupFour',
    name: 'groupFour',
    component: () => import('../views/groupFour.vue')
  },
  // 2人小组赛
  {
    path: '/groupTwo',
    name: 'groupTwo',
    component: () => import('../views/groupTwo.vue')
  }


];

const router = new VueRouter({
  mode: 'hash',
  routes,
});

// 全局路由守卫
router.beforeEach((to, from, next) => {
  // 如果目标路由是install页面，确保组件重新初始化
  if (to.name === 'install') {
    // 可以在这里添加一些全局的处理逻辑
    console.log('进入install页面');
  }
  next();
});

export default router;
