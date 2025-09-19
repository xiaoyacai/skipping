const { contextBridge, ipcRenderer } = require("electron");

// 安全地暴露 ipcRenderer 方法给渲染进程
contextBridge.exposeInMainWorld("electronAPI", {
  // 发送消息到主进程
  send: (channel, data) => {
    // 白名单通道
    let validChannels = [
      "toMain",
      "send-key-event",
      "send-data-to-bigscreen"
    ];
    if (validChannels.includes(channel)) {
      // 仅在开发环境中输出日志
      if (process.env.NODE_ENV === 'development') {
        //console.log('preload.js: 发送消息到主进程:', channel, data);
      }
      ipcRenderer.send(channel, data);
    }
  },
  
  // 监听主进程消息
  receive: (channel, func) => {
    let validChannels = [
      "fromMain",
      "key-event",
      "data-from-main"
    ];
    if (validChannels.includes(channel)) {
      // 仅在开发环境中输出日志
      if (process.env.NODE_ENV === 'development') {
        //console.log('preload.js: 注册接收事件监听器:', channel);
      }
      // 从 ipcRenderer.deliver 私有方法切换到 ipcRenderer.on 公开方法
      ipcRenderer.on(channel, (event, ...args) => {
        // 仅在开发环境中输出日志
        if (process.env.NODE_ENV === 'development') {
          //console.log('preload.js: 接收到主进程消息:', channel, ...args);
        }
        func(...args);
      });
    }
  },
  
  // 调用主进程方法并等待返回
  invoke: (channel, data) => {
    let validChannels = [
      "create-bigscreen-window",
      "close-bigscreen-window",
      "send-data-to-bigscreen",
      "get-display-info",
      "focus-bigscreen-window"
    ];
    if (validChannels.includes(channel)) {
      // 仅在开发环境中输出日志
      if (process.env.NODE_ENV === 'development') {
        //console.log('preload.js: 调用主进程方法:', channel, data);
      }
      return ipcRenderer.invoke(channel, data);
    }
  },

  // 创建大屏窗口
  createBigScreenWindow: (url) => {
    // 仅在开发环境中输出日志
    if (process.env.NODE_ENV === 'development') {
      //console.log('preload.js: 调用 createBigScreenWindow，URL:', url);
    }
    return ipcRenderer.invoke("create-bigscreen-window", url);
  },
  
  // 发送数据到大屏窗口
  sendDataToBigScreen: (data) => {
    // 仅在开发环境中输出日志
    if (process.env.NODE_ENV === 'development') {
      //console.log('preload.js: 发送数据到大屏窗口:', data);
    }
    return ipcRenderer.invoke("send-data-to-bigscreen", data);
  },
  
  // 关闭大屏窗口
  closeBigScreenWindow: () => {
    // 仅在开发环境中输出日志
    if (process.env.NODE_ENV === 'development') {
      //console.log('preload.js: 关闭大屏窗口');
    }
    return ipcRenderer.invoke("close-bigscreen-window");
  },
  
  // 聚焦大屏窗口
  focusBigScreenWindow: () => {
    // 仅在开发环境中输出日志
    if (process.env.NODE_ENV === 'development') {
      //console.log('preload.js: 聚焦大屏窗口');
    }
    return ipcRenderer.invoke("focus-bigscreen-window");
  },
  
  // 获取 Node.js 版本
  getNodeVersion: () => process.versions.node,

  // 获取 Electron 版本
  getElectronVersion: () => process.versions.electron,

  // 获取 Chrome 版本
  getChromeVersion: () => process.versions.chrome,
  
  // 获取显示器信息
  getDisplayInfo: () => {
    // 仅在开发环境中输出日志
    if (process.env.NODE_ENV === 'development') {
      //console.log('preload.js: 获取显示器信息');
    }
    return ipcRenderer.invoke("get-display-info");
  }
});

// 在渲染进程中暴露一些 Node.js API（仅用于开发）
if (process.env.NODE_ENV === "development") {
  contextBridge.exposeInMainWorld("nodeAPI", {
    fs: require("fs"),
    path: require("path"),
    os: require("os"),
  });
}