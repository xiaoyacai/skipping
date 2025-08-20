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
    websocketInitialized: false, // websocket 是否初始化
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
    SET_WEBSOCKET_INITIALIZED(state, initialized) {
      state.websocketInitialized = initialized;
    },
  },
  actions: {
    updateOnlineStatus({ commit }, status) {
      commit("SET_ONLINE_STATUS", status);
    },
    setCompetitionParams({ commit }, params) {
      commit("SET_COMPETITION_PARAMS", params);
    },

    async initCompetitionWebSocket({ commit, state }) {
      try {
        // 检查 WebSocket 是否已经初始化
        if (state.websocketInitialized) {
          return;
        }

        // 初始化 WebSocket
        await websocket.initWebSocket();

        // 等待连接建立
        const waitForOpen = () => {
          return new Promise((resolve, reject) => {
            const maxTries = 50;
            let tries = 0;
            const check = () => {
              if (websocket.getStatus() === 1) {
                resolve();
              } else {
                tries++;
                if (tries > maxTries) {
                  reject(new Error("WebSocket连接超时"));
                } else {
                  setTimeout(check, 100);
                }
              }
            };
            check();
          });
        };

        await waitForOpen();
        const msg = JSON.stringify({ type: "init" });
        websocket.sendWebsocket(msg);

        // 标记 WebSocket 已初始化
        commit("SET_WEBSOCKET_INITIALIZED", true);
      } catch (error) {
        console.error("WebSocket 初始化失败:", error);
        commit("SET_WEBSOCKET_INITIALIZED", false);
        throw error;
      }
    },
  },
  getters: {
    isOnline: state => state.isOnline,
  },

  modules: {},
});
