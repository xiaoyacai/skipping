# 跳绳比赛系统 - Electron 应用

这是一个基于 Vue 2 和 Electron 的跳绳比赛管理系统桌面应用。

## 功能特性

- 🏃‍♂️ 跳绳比赛管理
- 📊 实时数据统计
- 🎵 背景音乐控制
- 📱 响应式界面设计
- 🖥️ 桌面应用体验

## 开发环境要求

- Node.js 16.x 或更高版本
- npm 或 yarn 包管理器

## 安装依赖

```bash
npm install
```

## 开发模式

### 启动开发服务器
```bash
npm run serve
```

### 启动 Electron 开发模式
```bash
npm run electron:dev
```

## 构建应用

### 构建 Vue 项目
```bash
npm run build
```

### 构建 Electron 应用（打包）
```bash
npm run electron:build
```

### 构建 Electron 应用（仅打包，不创建安装程序）
```bash
npm run electron:pack
```

### 构建 Electron 应用（创建安装程序）
```bash
npm run electron:dist
```

## 项目结构

```
skipping_vue/
├── src/                    # Vue 源代码
│   ├── components/         # Vue 组件
│   ├── views/             # 页面视图
│   ├── router/            # 路由配置
│   ├── store/             # Vuex 状态管理
│   ├── utils/             # 工具函数
│   └── main.js            # Vue 入口文件
├── public/                # 静态资源
├── dist/                  # 构建输出目录
├── background.js          # Electron 主进程
├── preload.js            # Electron 预加载脚本
└── package.json          # 项目配置
```

## 使用说明

### 开发环境
1. 运行 `npm run electron:dev` 启动开发模式
2. 应用会自动打开，支持热重载
3. 开发工具会自动打开

### 生产环境
1. 运行 `npm run electron:dist` 构建应用
2. 构建完成后，在 `build` 目录中找到安装程序
3. 运行安装程序安装应用

## 技术栈

- **前端框架**: Vue 2.6.11
- **UI 组件库**: Element UI
- **桌面框架**: Electron 28.0.0
- **构建工具**: Vue CLI 4.5.15
- **包管理器**: npm

## 注意事项

- 确保在开发环境中使用 `npm run electron:dev` 而不是 `npm run serve`
- 生产构建需要先运行 `npm run build` 再运行 Electron 构建命令
- 应用支持 Windows 平台，构建输出为 NSIS 安装程序

## 故障排除

如果遇到构建问题，请尝试：
1. 删除 `node_modules` 和 `package-lock.json`
2. 重新运行 `npm install`
3. 运行 `npm run postinstall` 安装 Electron 依赖
