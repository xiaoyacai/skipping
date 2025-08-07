const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");
const isDev = !app.isPackaged;
// const isDev = true;
let mainWindow;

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
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false, // 仅开发环境可用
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
  });

  // 开发环境加载本地服务，生产环境加载打包文件
  if (isDev) {
    const indexPath = path.resolve(__dirname, "dist", "index.html");
    mainWindow.loadFile(indexPath);
    mainWindow.webContents.openDevTools(); // 自动打开调试工具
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

// 在这个文件中，你可以包含应用程序的其余特定主进程代码。
// 你也可以把它们放在单独的文件中，然后在这里导入。
