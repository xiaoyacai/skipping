import Vue from "vue";
import Vuex from "vuex";
import { getItem, setItem, removeItem } from "../utils/storage";
import websocket from "../utils/websocket";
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
    isOnline: false, // 设备在线状态
    competitionParams: null,
    selectAllStatus: true, // 新添加的状态值，默认为true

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
    SET_ONLINE_STATUS(state, status) {
      state.isOnline = status;
    },
    SET_COMPETITION_PARAMS(state, params) {
      state.competitionParams = params;
    },
    SET_SELECT_ALL_STATUS(state, status) { // 完善mutation实现
      state.selectAllStatus = status;
    },

  },
  actions: {
    updateOnlineStatus({ commit }, status) {
      commit("SET_ONLINE_STATUS", status);
    },
    setCompetitionParams({ commit }, params) {
      commit("SET_COMPETITION_PARAMS", params);
    },
    setSelectAllStatus({ commit }, status) { // 完善action实现
      commit("SET_SELECT_ALL_STATUS", status);
    },


  },
  getters: {
    isOnline: state => state.isOnline,
    selectAllStatus: state => state.selectAllStatus, // 新添加的getter
  },

  modules: {},
});