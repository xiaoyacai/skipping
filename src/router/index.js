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
  {
    path: '/textTwo',
    name: 'textTwo',
    component: () => import('../views/text1.vue')
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: () => import('../views/calendar.vue')
  },
  // 设置
  {
    path: '/install',
    name: 'install',
    component: () => import('../views/install.vue')
  },
  // 音乐设置
  {
    path:'/musicSet',
    name:'musicSet',
    component: () => import('../views/musicSet.vue')
  },
  // 16人比赛场次
  {
    path:'/competition',
    name:'competition',
    component: () => import('../views/competition.vue')
  },
  // 两人团体赛
  {
    path:'/teamTwo',
    name:'teamTwo',
    component: () => import('../views/teamTwo.vue')
  },
  // 四人团体赛
  {
    path:'/teamFour',
    name:'teamFour',
    component: () => import('../views/teamFour.vue')
  },
  // 八人团体赛
  {
    path:'/teamEight',
    name:'teamEight',
    component: () => import('../views/teamEight.vue')
  },
  // 16人团体赛
  {
    path:'/teamSixteen',
    name:'teamSixteen',
    component: () => import('../views/teamSixteen.vue')
  },
  // 32人团体赛
  {
    path:'/teamThirtytwo',
    name:'teamThirtytwo',
    component: () => import('../views/teamThirtytwo.vue')
  },
  // 60人团体赛
  {
    path:'/teamSixty',
    name:'teamSixty',
    component: ()=> import('../views/teamSixty.vue')
  },
  // 4人小组赛
  {
    path:'/groupFour',
    name:'groupFour',
    component: () => import('../views/groupFour.vue')
  },
  // 2人小组赛
  {
    path:'/groupTwo',
    name:'groupTwo',
    component: () => import('../views/groupTwo.vue')
  }

  
];

const router = new VueRouter({
  routes,
});

export default router;
