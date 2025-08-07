import Vue from "vue";
import Vuex from "vuex";
import { getItem, setItem, removeItem } from "../utils/storage";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    color: "red",
    idList: getItem("idList") || [],
    language: getItem("language") || 0,
    competeTeamSelectedNumber: getItem("competeTeamSelectedNumber") || 0,
    selectedDevices: {},
    competeTeamGroupValue: "", // 存储 groupValue
    competeTeamNumberValue: "", // 存储 numberValue
    competeTeamSelectedNumber: "",
  },
  mutations: {
    SET_COLOR(state, color) {
      state.color = color;
    },
    SET_IDLIST(state, idList) {
      state.idList = idList;
    },
    SET_LANG(state, language) {
      state.language = language;
    },
    SET_LANGUAGE(state, language) {
      state.language = language;
      setItem("language", language);
    },
    SET_COMPETE_TEAM_SELECTED_NUMBER(state, number) {
      state.competeTeamSelectedNumber = number;
      setItem("competeTeamSelectedNumber", number);
    },
    SET_SELECTED_DEVICE(state, { index, deviceId }) {
      Vue.set(state.selectedDevices, index, deviceId);
    },
    SET_COMPETE_TEAM_GROUP_VALUE(state, value) {
      state.competeTeamGroupValue = value;
    },
    SET_COMPETE_TEAM_NUMBER_VALUE(state, value) {
      state.competeTeamNumberValue = value;
    },
  },
  actions: {
    // async fetchCompetitions({ commit }) {
    //   try {
    //     const res = await fetch('/api/competitions'); // 示例请求
    //     const data = await res.json();
    //     commit('SET_COMPETITIONS', data);
    //   } catch (error) {
    //     console.error('获取 competitions 失败:', error);
    //   }
    // }
  },

  modules: {},
});
