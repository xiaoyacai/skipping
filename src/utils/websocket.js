/**
 * websocket.js - WebSocket 连接管理工具
 *
 * 功能：
 * 1. 管理 WebSocket 连接的生命周期
 * 2. 实现心跳机制保持连接
 * 3. 处理连接错误并自动重连
 * 4. 提供消息发送和接收的接口
 * 5. 处理连接关闭和断开逻辑
 */

import { Notification } from "element-ui";
// import { getToken } from "../utils/token";

var socket = null; // WebSocket 实例对象，用于存储当前连接
var lockReconnect = false; // 重连锁，防止重复重连
var timeout = 20 * 1000; // 心跳间隔时间，20秒
var timeoutObj = null; // 心跳定时器，用于发送心跳
var serverTimeoutObj = null; // 服务器响应超时定时器
var timeoutnum = null; // 重连定时器，用于延迟重连

/**
 * 初始化 WebSocket 连接
 * 1. 检查浏览器是否支持 WebSocket
 * 2. 创建 WebSocket 实例并设置事件处理程序
 * 3. 处理不支持 WebSocket 的情况，显示错误提示
 */
const initWebSocket = async () => {
  // console.log("开始初始化 WebSocket 连接...");

  if ("WebSocket" in window) {
    //const wsUrl = process.env.VUE_APP_WS_URL || "ws://localhost:8091/";
    const wsUrl = process.env.VUE_APP_WS_URL || "ws://192.168.3.166:8091/";
    //  console.log("尝试连接到 WebSocket 地址:", wsUrl);

    try {
      socket = new WebSocket(wsUrl);
      // console.log("WebSocket 实例创建成功:", socket);

      socket.onerror = webSocketOnError; // 错误处理
      socket.onmessage = webSocketOnMessage; // 消息接收
      socket.onclose = closeWebsocket; // 连接关闭
      socket.onopen = openWebsocket; // 连接成功

      //  console.log("WebSocket 事件处理器已设置");
    } catch (error) {
      console.error("创建 WebSocket 连接时发生错误:", error);
    }
  } else {
    console.error("浏览器不支持 WebSocket");
    Notification.error({
      title: "错误",
      message: "您的浏览器不支持websocket，请更换Chrome或者Firefox",
    });
  }
};

/**
 * WebSocket 连接成功回调
 * 启动心跳检测机制
 */
const openWebsocket = e => {
  // console.log("WebSocket 连接已成功建立:", e);
  start();
};

/**
 * 启动心跳机制
 * 1. 清除现有定时器
 * 2. 设置新定时器，定期发送心跳
 * 3. 检测连接状态，异常时进行重连
 * 4. 设置服务器响应超时，超时则关闭连接
 */
const start = () => {
  //console.log("启动心跳机制");

  // 清除现有定时器
  timeoutObj && clearTimeout(timeoutObj);
  serverTimeoutObj && clearTimeout(serverTimeoutObj);

  // 设置心跳定时器
  timeoutObj = setTimeout(function () {
    // console.log("心跳检测 - 当前连接状态:", socket ? socket.readyState : "未初始化");

    // 如果连接正常
    if (socket && socket.readyState == 1) {
      //  console.log("连接正常，可以发送心跳包");
      // 可以在此处发送心跳包
      // socket.send("heartbeat");
    } else {
      console.log("连接异常，准备重连");
      // 连接异常，进行重连
      reconnect();
    }

    // 设置服务器响应超时
    serverTimeoutObj = setTimeout(function () {
      console.log("服务器响应超时，关闭连接");
      // 超时则关闭连接
      if (socket) {
        socket.close();
      }
    }, timeout);
  }, timeout);
};

/**
 * WebSocket 重连机制
 * 1. 检查重连锁，防止重复重连
 * 2. 设置重连锁，防止并发重连
 * 3. 清除现有重连定时器
 * 4. 设置新的重连定时器，延迟1秒后重连
 */
const reconnect = () => {
  //console.log("尝试重连...");

  if (lockReconnect) {
    //  console.log("重连锁已锁定，取消重连");
    return;
  }

  lockReconnect = true;
  //console.log("设置重连锁");

  // 清除现有重连定时器
  timeoutnum && clearTimeout(timeoutnum);

  // 设置新的重连定时器
  timeoutnum = setTimeout(function () {
    // console.log("执行重连...");
    // 初始化新的WebSocket连接
    initWebSocket();
    lockReconnect = false;
    //  console.log("重连完成，释放重连锁");
  }, 1000);
};

/**
 * 重置心跳机制
 * 1. 清除现有心跳定时器
 * 2. 清除服务器响应超时定时器
 * 3. 重新启动心跳机制
 */
const reset = () => {
  //console.log("重置心跳机制");
  // 清除定时器
  clearTimeout(timeoutObj);
  clearTimeout(serverTimeoutObj);

  // 重启心跳机制
  start();
};

/**
 * 发送 WebSocket 消息
 * @param {string} e - 要发送的消息内容
 */
const sendWebsocket = e => {
  // console.log("发送 WebSocket 消息:", e);
  if (socket && socket.readyState === 1) {
    socket.send(e);
  } else {
    console.warn("WebSocket 未连接，无法发送消息。当前状态:", socket ? socket.readyState : "未初始化");
  }
};
/**
 * WebSocket 错误处理
 * 1. 重新初始化 WebSocket 连接
 * 2. 尝试重新连接
 */
const webSocketOnError = e => {
  console.error("WebSocket 发生错误:", e);
  // console.log("尝试重新初始化连接...");
  initWebSocket();
  reconnect();
};

/**
 * 处理服务器返回的消息
 * 1. 解析收到的消息数据
 * 2. 通过自定义事件分发消息
 * 3. 重置心跳机制
 * @param {MessageEvent} e - WebSocket 消息事件
 */
const webSocketOnMessage = e => {
  // console.log("WebSocket 接收到消息:", e.data);

  // 判断是否登录
  //   if (getToken()) {
  try {
    const parsedData = JSON.parse(e?.data);
    //console.log("解析后的数据:", parsedData);

    // 通过自定义事件分发消息
    window.dispatchEvent(
      new CustomEvent("onmessageWS", {
        detail: {
          data: parsedData,
        },
      }),
    );
  } catch (error) {
    console.error("解析 WebSocket 消息时出错:", error);
  }
  //   }
  // 重置心跳机制
  reset();
};

/**
 * WebSocket 连接关闭回调
 * 触发重连机制
 */
const closeWebsocket = e => {
  //  console.log("WebSocket 连接已关闭:", e);
  // console.log("触发重连机制...");
  reconnect();
};

/**
 * 主动断开 WebSocket 连接
 * 1. 调用 WebSocket 的 close 方法关闭连接
 * 2. 输出连接关闭日志
 */
const close = () => {
  // console.log("主动关闭 WebSocket 连接");
  if (socket) {
    socket.close();
    console.log("WebSocket 连接已关闭:", socket);
  } else {
    console.log("WebSocket 连接未初始化");
  }
};

/**
 * 获取当前 WebSocket 连接状态
 * @returns {number|undefined} - readyState 状态码，或 undefined（未初始化）
 */
const getStatus = () => {
  if (!socket) {
    console.log("WebSocket 未初始化");
    return undefined;
  }
  //console.log("当前 WebSocket 状态:", socket.readyState);
  return socket.readyState;
};
/**
 * 导出 WebSocket 工具方法
 * @returns {object} - 包含以下方法：
 *  initWebSocket: 初始化 WebSocket 连接
 *  sendWebsocket: 发送 WebSocket 消息
 *  webSocketOnMessage: 处理接收到的消息
 *  close: 主动关闭 WebSocket 连接
 */
export default { initWebSocket, sendWebsocket, webSocketOnMessage, close, getStatus };
