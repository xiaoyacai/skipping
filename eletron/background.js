const { app, BrowserWindow, Menu, screen, ipcMain } = require("electron");
const path = require("path");
const url = require("url");
const isDev = !app.isPackaged;
// 强制打开 DevTools（需要关闭时改为 false）
const forceOpenDevTools = false;
const shouldOpenDevTools = forceOpenDevTools || process.argv.includes("--devtools") || process.env.ELECTRON_OPEN_DEVTOOLS === "1";
// const isDev = true;
let mainWindow;
let bigScreenWindow = null;

// 获取第二个屏幕的显示信息
function getSecondDisplay() {
  const displays = screen.getAllDisplays();
  //console.log('所有显示器信息:', displays);

  // 返回除了主屏幕之外的第一个屏幕
  const primaryDisplay = screen.getPrimaryDisplay();
  //console.log('主显示器信息:', primaryDisplay);

  const secondDisplay = displays.find(display => display.id !== primaryDisplay.id) || null;
  //console.log('第二显示器信息:', secondDisplay);

  return secondDisplay;
}

// 创建大屏窗口并显示在第二个屏幕上
function createBigScreenWindow(url) {
  //console.log('开始创建大屏窗口，URL:', url);
  //console.log('当前进程信息:', process.type, process.versions);
  //console.log('__dirname:', __dirname);

  // 如果大屏窗口已经存在，则先关闭它
  if (bigScreenWindow && !bigScreenWindow.isDestroyed()) {
    //console.log('大屏窗口已存在，先关闭它');
    try {
      bigScreenWindow.close();
      bigScreenWindow = null;
    } catch (error) {
      console.error("关闭已有大屏窗口时出错:", error);
    }
  }

  try {
    // 获取第二个屏幕信息
    const secondDisplay = getSecondDisplay();

    // 如果没有第二个显示器，使用主显示器
    const targetDisplay = secondDisplay || screen.getPrimaryDisplay();
    //console.log('目标显示器:', targetDisplay);

    // 先创建一个非全屏窗口，定位到目标显示器
    bigScreenWindow = new BrowserWindow({
      // 将窗口定位到目标屏幕
      x: targetDisplay.bounds.x + 100, // 稍微偏移以确保可见
      y: targetDisplay.bounds.y + 100,
      width: Math.min(1200, targetDisplay.bounds.width - 200),
      height: Math.min(800, targetDisplay.bounds.height - 200),
      fullscreen: false, // 初始不全屏
      autoHideMenuBar: true,
      webPreferences: {
        nodeIntegration: false, // 更安全的设置
        contextIsolation: true, // 更安全的设置
        //  devTools: true, // 明确允许打开开发者工具（打包时也有效）
        webSecurity: !isDev, // 开发环境禁用web安全，生产环境启用
        preload: path.join(__dirname, "preload.js"), // 修正preload.js路径
      },
      icon: path.join(__dirname, "public/favicon.ico"),
      show: false,
      titleBarStyle: "default",
    });

    //console.log('创建的窗口位置:', {
    //   x: targetDisplay.bounds.x + 100,
    //   y: targetDisplay.bounds.y + 100
    // });

    // 完全移除菜单栏
    bigScreenWindow.setMenu(null);

    // 加载指定URL
    //console.log('准备加载URL:', url);
    //console.log('窗口加载器状态:', bigScreenWindow.webContents.isLoading() ? '正在加载' : '空闲');

    if (isDev) {
      //console.log('开发环境：通过loadURL加载远程/本地服务:', url);
      bigScreenWindow.loadURL(url);
    } else {
      // 生产环境加载打包文件
      //console.log('生产环境：通过文件系统加载应用');
      // 检查URL是否指向特定的路由，如果是则加载对应的文件
      if (url && url.includes("#/")) {
        // 如果URL包含hash路由，提取路由部分并映射到对应的文件
        const route = url.split("#/")[1];
        const indexPath = path.join(__dirname, "dist", "index.html");
        const fullUrl = `file://${indexPath}#/${route}`;
        //console.log('检测到Hash路由:', route);
        //console.log('生产环境加载URL:', fullUrl);
        bigScreenWindow.loadURL(fullUrl);
      } else {
        // 默认情况加载index.html
        const indexPath = path.join(__dirname, "dist", "index.html");
        //console.log('加载默认index文件:', indexPath);
        if (require("fs").existsSync(indexPath)) {
          //console.log('文件存在，开始加载...');
          bigScreenWindow.loadFile(indexPath);
        } else {
          console.error("目标文件不存在:", indexPath);
          throw new Error(`应用文件未找到: ${indexPath}`);
        }
      }
    }

    // 窗口准备好后显示并进入全屏
    bigScreenWindow.once("ready-to-show", () => {
      //console.log('大屏窗口事件触发: ready-to-show');
      //console.log('窗口当前位置:', bigScreenWindow.getBounds());
      //console.log('即将显示窗口');
      bigScreenWindow.show();

      // 记录显示后的状态
      //console.log('窗口已显示，可见状态:', bigScreenWindow.isVisible());

      // 强制打开 / 可控打开 DevTools
      if (shouldOpenDevTools) {
        // 在全屏或打包时使用 'detach' 模式打开独立的开发者工具窗口，保证可见
        // bigScreenWindow.webContents.openDevTools({ mode: "detach" });
      }

      // 延迟一点时间再进入全屏，确保窗口已在正确显示器上
      setTimeout(() => {
        if (!bigScreenWindow.isDestroyed()) {
          //console.log('执行全屏操作，当前全屏状态:', bigScreenWindow.isFullScreen());
          bigScreenWindow.setFullScreen(true);
          //console.log('全屏设置完成');
        } else {
          console.warn("尝试设置全屏时窗口已被销毁");
        }
      }, 300);
    });

    // 添加额外的生命周期日志
    bigScreenWindow.on("show", () => {
      //console.log('大屏窗口事件: show');
    });

    bigScreenWindow.on("hide", () => {
      //console.log('大屏窗口事件: hide');
    });

    bigScreenWindow.on("focus", () => {
      //console.log('大屏窗口事件: focus');
    });

    bigScreenWindow.on("blur", () => {
      //console.log('大屏窗口事件: blur');
    });

    // 监听窗口关闭事件
    bigScreenWindow.on("close", () => {
      //console.log('大屏窗口事件: close - 窗口即将关闭');
      //console.log('关闭原因: 用户操作');
    });

    bigScreenWindow.on("closed", () => {
      //console.log('大屏窗口事件: closed - 窗口已关闭，释放引用');
      bigScreenWindow = null;
      //console.log('大屏窗口引用已置为null');
    });

    // 处理 F11 全屏切换和 Esc 退出全屏
    bigScreenWindow.webContents.on("before-input-event", (event, input) => {
      //console.log('大屏窗口键盘事件:', input.key, 'type:', input.type, 'modifiers:', input.modifiers);
      if (input.key === "Escape") {
        //console.log('检测到ESC键，当前全屏状态:', bigScreenWindow.isFullScreen());
        //console.log('执行退出全屏操作');
        bigScreenWindow.setFullScreen(false);
      }
      if (input.key === "F11") {
        //console.log('检测到F11键，阻止默认行为并切换全屏');
        event.preventDefault();
        const willEnterFullscreen = !bigScreenWindow.isFullScreen();
        //console.log(`F11 - 切换全屏: ${willEnterFullscreen ? '进入' : '退出'}`);
        bigScreenWindow.setFullScreen(willEnterFullscreen);
      }
    });

    // 添加页面加载事件日志
    bigScreenWindow.webContents.on("did-start-loading", () => {
      //console.log('大屏窗口页面开始加载');
    });

    bigScreenWindow.webContents.on("did-finish-load", () => {
      //console.log('大屏窗口页面加载完成');
      //console.log('页面标题:', bigScreenWindow.webContents.getTitle());
    });

    bigScreenWindow.webContents.on("did-fail-load", (event, errorCode, errorDescription) => {
      console.error("大屏窗口页面加载失败:", errorCode, errorDescription);
    });

    return Promise.resolve({ success: true, message: "大屏窗口创建成功" });
  } catch (error) {
    console.error("创建大屏窗口失败:", error);
    return Promise.reject({ success: false, message: "创建大屏窗口失败: " + error.message });
  }
}

// 关闭大屏窗口
function closeBigScreenWindow() {
  if (bigScreenWindow && !bigScreenWindow.isDestroyed()) {
    bigScreenWindow.close();
    bigScreenWindow = null;
    return { success: true, message: "大屏窗口已关闭" };
  }
  return { success: false, message: "没有打开的大屏窗口" };
}

// 聚焦大屏窗口
function focusBigScreenWindow() {
  if (bigScreenWindow && !bigScreenWindow.isDestroyed()) {
    bigScreenWindow.focus();
    return { success: true, message: "大屏窗口已聚焦" };
  }
  return { success: false, message: "没有打开的大屏窗口" };
}

// 发送数据到大屏窗口
function sendDataToBigScreen(data) {
  //console.log('主进程准备发送数据到大屏窗口:', data);
  if (bigScreenWindow && !bigScreenWindow.isDestroyed()) {
    bigScreenWindow.webContents.send("data-from-main", data);
    //console.log('主进程已发送数据到大屏窗口');
    return { success: true, message: "数据已发送到大屏窗口" };
  }
  //console.log('主进程发送数据失败：没有打开的大屏窗口');
  return { success: false, message: "没有打开的大屏窗口" };
}

// 获取显示器信息
function getDisplayInfo() {
  const displays = screen.getAllDisplays();
  const primaryDisplay = screen.getPrimaryDisplay();
  return {
    displays: displays,
    primaryDisplay: primaryDisplay,
    secondDisplay: displays.find(display => display.id !== primaryDisplay.id) || null,
  };
}

// 已在 app.whenReady() 中统一注册 IPC 处理器，避免重复注册
// 所有 IPC 处理器都在 app.whenReady() 中集中管理

function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    fullscreen: true, // ✅ 默认全屏
    autoHideMenuBar: true, // ✅ 自动隐藏菜单栏（Alt 显示）
    webPreferences: {
      nodeIntegration: false, // 更安全的设置
      contextIsolation: true, // 更安全的设置
      //  devTools: true, // 明确允许打开开发者工具（打包时也有效）
      webSecurity: !isDev, // 开发环境禁用web安全，生产环境启用
      preload: path.join(__dirname, "preload.js"), // 确保主窗口也加载preload.js
    },
    icon: path.join(__dirname, "public/favicon.ico"), // 应用图标
    show: false, // 先隐藏窗口
    titleBarStyle: "default", // 窗口标题栏样式
  });

  // ✅ 完全移除菜单栏（更保险）
  Menu.setApplicationMenu(null);

  // ✅ 按 Esc 键退出全屏
  mainWindow.webContents.on("before-input-event", (event, input) => {
    if (input.key === "Escape") {
      mainWindow.setFullScreen(false);
    }
    // 按下 F11 切换全屏状态
    if (input.key === "F11") {
      event.preventDefault(); // 阻止默认行为（比如浏览器 F11）
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
    }
  });

  // 窗口准备好后显示
  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
    // 强制打开 / 可控打开 DevTools
    if (shouldOpenDevTools) {
      // 在全屏或打包时使用 'detach' 模式打开独立的开发者工具窗口，保证可见
      //   mainWindow.webContents.openDevTools({ mode: "detach" });
    }
  });

  // 开发环境加载本地服务，生产环境加载打包文件
  if (isDev) {
    const indexPath = path.resolve(__dirname, "dist", "index.html");
    mainWindow.loadFile(indexPath);
    // mainWindow.webContents.openDevTools(); // 已在 ready-to-show 中统一打开
  } else {
    mainWindow.loadFile(path.join(__dirname, "dist/index.html"));
  }

  // 窗口关闭时触发
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// 当 Electron 完成初始化并准备创建浏览器窗口时调用此方法
app.whenReady().then(() => {
  createWindow();

  // 处理创建大屏窗口的请求
  ipcMain.handle("create-bigscreen-window", (event, url) => {
    return createBigScreenWindow(url);
  });

  // 处理关闭大屏窗口的请求
  ipcMain.handle("close-bigscreen-window", () => {
    return closeBigScreenWindow();
  });

  // 处理聚焦大屏窗口的请求
  ipcMain.handle("focus-bigscreen-window", () => {
    return focusBigScreenWindow();
  });

  // 处理发送数据到大屏窗口的请求
  ipcMain.handle("send-data-to-bigscreen", (event, data) => {
    return sendDataToBigScreen(data);
  });

  // 处理获取显示器信息的请求
  ipcMain.handle("get-display-info", () => {
    return getDisplayInfo();
  });

  // 在 macOS 上，当点击 dock 图标并且没有其他窗口打开时，
  // 通常在应用程序中重新创建一个窗口。
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 当所有窗口都关闭时退出应用
app.on("window-all-closed", () => {
  // 在 macOS 上，除非用户用 Cmd + Q 确定地退出，
  // 否则绝大部分应用及其菜单栏会保持激活。
  if (process.platform !== "darwin") {
    app.quit();
  }
});
