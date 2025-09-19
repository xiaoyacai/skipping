/**
 * 全局大屏窗口管理器
 * 用于管理大屏窗口的创建和生命周期，确保在主页面切换时大屏不关闭
 */

class BigScreenManager {
  constructor() {
    // 存储当前打开的大屏窗口
    this.bigScreenWindow = null;
    // 存储当前大屏的类型
    this.currentScreenType = null;
    // 存储待发送的数据
    this.pendingData = null;
    // 存储数据发送类型
    this.dataType = null;
  }

  /**
   * 创建或显示大屏窗口
   * @param {Object} router 路由对象
   * @param {String} screenType 大屏类型
   * @returns {Promise} 返回窗口创建的Promise
   */
  async createOrShowScreen(router, screenType) {
    //console.log("BigScreenManager: createOrShowScreen called with screenType:", screenType);
    //console.log("BigScreenManager: currentScreenType:", this.currentScreenType);

    // 如果当前窗口已经打开且类型相同，则聚焦到该窗口
    if (this.currentScreenType === screenType) {
      //console.log("BigScreenManager: 窗口已存在且类型相同，聚焦到该窗口");

      // 增强Electron环境检测
      const isElectron = !!(window.electronAPI && typeof window.electronAPI === "object");
      const hasFocusBigScreenWindow = !!(isElectron && window.electronAPI.focusBigScreenWindow);
      //console.log("BigScreenManager: Electron环境检测:", {
      //   isElectron,
      //   hasFocusBigScreenWindow,
      //   electronAPI: window.electronAPI,
      //   typeofElectronAPI: typeof window.electronAPI,
      // });

      // 如果在Electron环境中，通过Electron API聚焦窗口
      if (hasFocusBigScreenWindow) {
        //console.log("BigScreenManager: 在Electron环境中，使用Electron API聚焦窗口");
        window.electronAPI.focusBigScreenWindow();
      } else if (this.bigScreenWindow && !this.bigScreenWindow.closed) {
        //console.log("BigScreenManager: 使用window.focus聚焦窗口");
        this.bigScreenWindow.focus();
      }

      // 如果有待发送的数据，则发送数据
      if (this.pendingData) {
        //console.log("BigScreenManager: 发送待处理数据");
        this.sendDataToScreen(this.pendingData, this.dataType);
      }
      return this.bigScreenWindow;
    }

    // 如果有已打开的窗口但类型不同，先关闭旧窗口
    if (this.currentScreenType && this.currentScreenType !== screenType) {
      //console.log("BigScreenManager: 当前窗口类型不同，先关闭旧窗口");
      await this.closeScreen();
    }

    try {
      //console.log("BigScreenManager: 开始创建新窗口，screenType:", screenType);
      // 构建大屏页面的完整URL
      const routeData = router.resolve({ name: screenType });
      //console.log("BigScreenManager: 解析路由结果:", routeData);

      // 增强Electron环境检测
      const isElectron = !!(window.electronAPI && typeof window.electronAPI === "object");
      const hasCreateBigScreenWindow = !!(isElectron && window.electronAPI.createBigScreenWindow);
      //console.log("BigScreenManager: Electron环境检测:", {
      //   isElectron,
      //   hasCreateBigScreenWindow,
      //   electronAPI: window.electronAPI,
      //   typeofElectronAPI: typeof window.electronAPI,
      // });

      // 如果在Electron环境中，使用Electron API创建窗口
      if (hasCreateBigScreenWindow) {
        //console.log("BigScreenManager: 在Electron环境中，使用Electron API创建窗口");
        // 修复URL生成逻辑
        let bigScreenUrl;
        if (window.location.protocol === "file:") {
          // 在Electron环境中，使用完整的文件路径
          // 确保我们有正确的基础URL
          const baseUrl = window.location.href.split("#")[0];
          if (baseUrl && baseUrl !== "file://") {
            bigScreenUrl = baseUrl + routeData.href;
          } else {
            // 回退到使用默认路径
            bigScreenUrl = "file://" + __dirname + "/dist/index.html" + routeData.href;
          }
        } else {
          // 在Web环境中，使用origin
          bigScreenUrl = window.location.origin + routeData.href;
        }
        //console.log("BigScreenManager: 大屏URL:", bigScreenUrl);
        //console.log("BigScreenManager: window.location:", window.location);
        //console.log("BigScreenManager: __dirname:", typeof __dirname !== 'undefined' ? __dirname : 'undefined');
        const result = await window.electronAPI.createBigScreenWindow(bigScreenUrl);
        //console.log("BigScreenManager: 大屏窗口创建结果:", result);
        // Electron环境中不需要保存窗口引用，因为窗口由主进程管理
        this.currentScreenType = screenType;
        return result;
      } else {
        //console.log("BigScreenManager: 不在Electron环境中，使用window.open创建窗口");
        console.warn("BigScreenManager: Electron API不可用，回退到window.open方法");
        // 如果不在Electron环境中，使用window.open创建窗口
        const bigScreenUrl = window.location.origin + routeData.href;
        //console.log("BigScreenManager: 大屏URL:", bigScreenUrl);
        this.bigScreenWindow = window.open(bigScreenUrl, "_blank", "fullscreen=yes,scrollbars=no,resizable=no,toolbar=no,menubar=no,location=no");
        //console.log("BigScreenManager: window.open创建的窗口:", this.bigScreenWindow);
        this.currentScreenType = screenType;
        return this.bigScreenWindow;
      }
    } catch (error) {
      console.error("BigScreenManager: 创建大屏窗口时出错:", error);
      throw error;
    }
  }

  /**
   * 向大屏窗口发送数据
   * @param {Object} data 要发送的数据
   * @param {String} dataType 数据类型
   */
  sendDataToScreen(data, dataType) {
    // 如果提供了数据和类型，则更新待发送数据
    if (data !== undefined && dataType !== undefined) {
      this.pendingData = data;
      this.dataType = dataType;
      // 仅在开发环境中输出日志
      if (process.env.NODE_ENV === "development") {
        ////console.log("bigScreenManager: 设置待发送数据:", { data, dataType });
      }
    }

    // 增强Electron环境检测
    const isElectron = !!(window.electronAPI && typeof window.electronAPI === "object");
    const hasSendDataToBigScreen = !!(isElectron && window.electronAPI.sendDataToBigScreen);

    // 仅在开发环境中输出日志
    if (process.env.NODE_ENV === "development") {
      ////console.log("sendDataToScreen - Electron检测:", {
      //   isElectron,
      //   hasSendDataToBigScreen,
      //   pendingData: this.pendingData,
      //   dataType: this.dataType,
      // });
    }

    // 如果在Electron环境中，通过Electron API发送数据
    if (hasSendDataToBigScreen) {
      if (this.pendingData && this.dataType) {
        // 仅在开发环境中输出日志
        if (process.env.NODE_ENV === "development") {
          ////console.log("bigScreenManager: 通过Electron API发送数据");
        }
        window.electronAPI.sendDataToBigScreen({
          type: this.dataType,
          data: this.pendingData,
        });
      }
      return;
    }

    // 如果大屏窗口存在且未关闭，则发送数据
    if (this.bigScreenWindow && !this.bigScreenWindow.closed) {
      if (this.pendingData && this.dataType) {
        // 仅在开发环境中输出日志
        if (process.env.NODE_ENV === "development") {
          ////console.log("bigScreenManager: 通过postMessage发送数据");
        }
        this.bigScreenWindow.postMessage(
          {
            type: this.dataType,
            data: this.pendingData,
          },
          "*",
        );
      }
    }
  }

  /**
   * 关闭大屏窗口
   */
  async closeScreen() {
    // 增强Electron环境检测
    const isElectron = !!(window.electronAPI && typeof window.electronAPI === "object");
    const hasCloseBigScreenWindow = !!(isElectron && window.electronAPI.closeBigScreenWindow);

    //console.log("closeScreen - Electron检测:", {
    //   isElectron,
    //   hasCloseBigScreenWindow,
    //   currentScreenType: this.currentScreenType,
    // });

    try {
      // 如果在Electron环境中，通过Electron API关闭窗口
      if (hasCloseBigScreenWindow) {
        //console.log("通过Electron API关闭窗口");
        const result = await window.electronAPI.closeBigScreenWindow();
        //console.log("Electron API关闭窗口结果:", result);
      } else if (this.bigScreenWindow && !this.bigScreenWindow.closed) {
        // 如果大屏窗口存在且未关闭，则关闭窗口
        //console.log("通过window.close关闭窗口");
        this.bigScreenWindow.close();
      }
    } catch (error) {
      console.error("关闭大屏窗口时出错:", error);
    }

    this.bigScreenWindow = null;
    this.currentScreenType = null;
    this.pendingData = null;
    this.dataType = null;
  }

  /**
   * 获取当前大屏窗口状态
   * @returns {Object} 窗口状态信息
   */
  getScreenStatus() {
    return {
      isOpen: !!(this.bigScreenWindow && !this.bigScreenWindow.closed),
      screenType: this.currentScreenType,
      hasPendingData: !!(this.pendingData && this.dataType),
    };
  }
}

// 创建并导出单例实例
export default new BigScreenManager();
