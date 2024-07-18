import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    color:'red'
  },
  mutations: {
    SET_COLOR(state,color){
      state.color = color
    }
  },
  actions: {

  },
  modules: {},
});
