import Vue from "vue";
import Vuex from "vuex";
import { getItem, setItem, removeItem } from '../utils/storage'

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    color:'red',
    idList:getItem('idList') || [],
    language:getItem('language') || 0,
    
  },
  mutations: {
    SET_COLOR(state,color){
      state.color = color
    },
    SET_IDLIST(state,idList){
      state.idList = idList
    },
    SET_LANG(state,language){
      state.language = language
    },
    SET_LANGUAGE(state,language){
      state.language = language
      setItem('language',language)
    },
  },
  actions: {

  },
  modules: {},
});
