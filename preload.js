const { contextBridge, ipcRenderer } = require('electron')

// 暴露受保护的 API 到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 发送消息到主进程
  send: (channel, data) => {
    // 白名单频道
    const validChannels = ['toMain']
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data)
    }
  },
  
  // 从主进程接收消息
  receive: (channel, func) => {
    const validChannels = ['fromMain']
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => func(...args))
    }
  },
  
  // 获取 Node.js 版本
  getNodeVersion: () => process.versions.node,
  
  // 获取 Electron 版本
  getElectronVersion: () => process.versions.electron,
  
  // 获取 Chrome 版本
  getChromeVersion: () => process.versions.chrome
})

// 在渲染进程中暴露一些 Node.js API（仅用于开发）
if (process.env.NODE_ENV === 'development') {
  contextBridge.exposeInMainWorld('nodeAPI', {
    fs: require('fs'),
    path: require('path'),
    os: require('os')
  })
} 