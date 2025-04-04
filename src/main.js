import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

import elTableInfiniteScroll from 'el-table-infinite-scroll'
Vue.use(elTableInfiniteScroll)

import directive from '@/components/change'

import './utils/rem';

import * as echarts from 'echarts'
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';

import websocket from './utils/websocket';
Vue.prototype.$websocket = websocket;


Vue.use(ElementUI);
Vue.directive("change",directive)


Vue.prototype.$echarts = echarts

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
