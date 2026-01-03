# Wujie 微前端项目

这是一个使用 Wujie 微前端框架创建的示例项目，包含一个 Vue 3 主应用和一个 React 子应用。

## 项目结构

```
wujie/
├── main-app/      # 主应用 (Vue 3)
└── sub-app/       # 子应用 (React)
```

## 技术栈

- **主应用**: Vue 3 + Vite + Wujie Vue3
- **子应用**: React + Vite + Wujie

## 快速开始

### 1. 安装依赖

分别进入主应用和子应用目录安装依赖：

```bash
# 安装主应用依赖
cd main-app
npm install

# 安装子应用依赖
cd ../sub-app
npm install
```

### 2. 启动项目

需要同时启动主应用和子应用：

**方式一：分别启动（推荐）**

打开两个终端窗口：

```bash
# 终端1：启动子应用（端口 5174）
cd sub-app
npm run dev

# 终端2：启动主应用（端口 5173）
cd main-app
npm run dev
```

**方式二：使用 npm-run-all（需要全局安装）**

```bash
# 在根目录下安装 npm-run-all
npm install -g npm-run-all

# 同时启动两个应用
npm-run-all --parallel "cd main-app && npm run dev" "cd sub-app && npm run dev"
```

### 3. 访问应用

- 主应用: http://localhost:5173
- 子应用: http://localhost:5174

主应用会自动加载子应用，你可以在主应用的页面中看到嵌入的 React 子应用。

## 配置说明

### 主应用配置

主应用使用 `wujie-vue3` 来嵌入子应用：

- 在 `main.js` 中引入并注册 WujieVue
- 在 `App.vue` 中使用 `<WujieVue>` 组件嵌入子应用
- 子应用 URL 配置为 `http://localhost:5174/`

### 子应用配置

子应用需要配置 Wujie 生命周期钩子：

- 在 `main.jsx` 中配置 `window.__WUJIE_MOUNT` 和 `window.__WUJIE_UNMOUNT`
- 在 `vite.config.js` 中配置跨域支持（CORS）
- 子应用运行在端口 5174

## 功能特性

- ✅ 主应用和子应用可以独立运行
- ✅ 支持子应用的热更新（HMR）
- ✅ 支持跨域资源共享（CORS）
- ✅ 子应用生命周期管理
- ✅ 主应用和子应用可以独立开发
- ✅ **主应用和子应用双向通信**
  - 通过事件总线（EventBus）进行消息传递
  - 通过 Props 传递数据
  - 实时更新和响应

## 通信功能说明

### 1. 事件总线通信（EventBus）

主应用和子应用可以通过 Wujie 的事件总线进行双向通信：

**主应用发送消息给子应用：**
```javascript
import { bus } from 'wujie'
bus.$emit('main-to-sub', { content: '消息内容' })
```

**子应用发送消息给主应用：**
```javascript
window.$wujie.bus.$emit('sub-to-main', { content: '消息内容' })
```

**监听消息：**
```javascript
// 主应用监听
bus.$on('sub-to-main', (data) => {
  console.log('收到子应用消息:', data)
})

// 子应用监听
window.$wujie.bus.$on('main-to-sub', (data) => {
  console.log('收到主应用消息:', data)
})
```

### 2. Props 数据传递

主应用可以通过 Props 向子应用传递数据：

**主应用传递 Props：**
```vue
<WujieVue
  name="sub-app"
  :url="subAppUrl"
  :props="propsData"
></WujieVue>
```

**子应用接收 Props：**
```javascript
const props = window.$wujie.props
```

### 3. 通信示例

项目已实现完整的通信示例：
- 主应用可以向子应用发送消息
- 子应用可以向主应用发送消息
- 主应用可以通过 Props 传递数据给子应用
- 子应用可以实时接收 Props 更新

## 注意事项

1. 确保子应用先启动，然后再启动主应用
2. 如果修改了子应用的端口，需要同步更新主应用中 `App.vue` 的 `subAppUrl`
3. 子应用必须配置跨域支持，否则主应用无法加载子应用资源
4. 通信功能仅在子应用运行在 Wujie 环境中时可用（`window.__POWERED_BY_WUJIE__` 为 true）

## 开发建议

- 主应用和子应用可以分别由不同的团队开发
- 子应用可以独立部署和运行
- 使用不同的端口可以避免开发时的冲突

