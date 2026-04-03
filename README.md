# NPM 包组件动态加载器

一个基于 Vue 3 + TypeScript + Vite 的动态组件加载应用，可以在浏览器中实时加载和预览任何 npm 包中的 Vue 组件。

## 功能特性

- 动态加载任何 npm 包中的 Vue 组件
- 支持指定组件名称和版本号
- Tab 标签页管理多个组件
- 从 ESM CDN (esm.sh) 实时加载包
- 响应式设计，支持移动端和桌面端
- 内置快速测试示例
- 推荐测试包列表

## 使用方法

### 1. 基本使用

在输入框中输入 npm 包名，点击"加载组件"按钮：

```
包名：vue-qrcode-reader
组件名：QrcodeStream
版本：（留空使用最新版本）
```

### 2. 快速测试

应用内置了三个示例包，点击快速测试按钮即可体验：

- **QR 码扫描组件** - 来自 `vue-qrcode-reader` 包
- **VueUse 工具组件** - 来自 `@vueuse/components` 包
- **Emoji 选择器** - 来自 `vue3-emoji-picker` 包

### 3. 推荐测试包

以下是一些适合测试的 Vue 组件包：

#### 简单展示组件

```
包名：vue-loading-overlay
组件名：Loading
```

```
包名：vue-toastification
组件名：Toast
```

#### 交互组件

```
包名：v-calendar
组件名：Calendar
```

```
包名：@vueuse/components
组件名：OnClickOutside
```

#### 功能组件

```
包名：vue-qrcode-reader
组件名：QrcodeStream
```

```
包名：vue3-emoji-picker
组件名：EmojiPicker
```

## 技术实现

### 动态加载机制

应用使用 ESM CDN (esm.sh) 实现浏览器端的动态包加载：

```typescript
const cdnUrl = `https://esm.sh/${packageName}@${version}`;
const module = await import(/* @vite-ignore */ cdnUrl);
```

### 组件结构

- `src/App.vue` - 主应用界面，包含输入控件和 Tab 管理
- `src/components/DynamicComponent.vue` - 动态组件包装器
- `src/utils/packageLoader.ts` - CDN 包加载工具

### 核心功能

1. **动态导入**：使用浏览器原生 `import()` 函数从 CDN 加载模块
2. **组件解析**：支持默认导出和命名导出组件
3. **Tab 管理**：可以同时加载和预览多个组件
4. **错误处理**：完善的错误提示和验证机制

## 注意事项

1. **兼容性**：只能加载支持 ESM 格式的 npm 包
2. **组件名称**：如果包导出了多个组件，需要指定具体的组件名
3. **版本号**：建议使用特定版本号以确保稳定性
4. **网络要求**：需要连接到 esm.sh CDN
5. **CORS 限制**：某些包可能需要额外的 CORS 配置

## 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 技术栈

- Vue 3 (Composition API)
- TypeScript
- Vite
- ESM CDN (esm.sh)

## 项目结构

```
vue-ui-dynamic-loader/
├── src/
│   ├── components/
│   │   └── DynamicComponent.vue    # 动态组件包装器
│   ├── utils/
│   │   └── packageLoader.ts        # 包加载工具
│   ├── App.vue                     # 主应用组件
│   ├── main.ts                     # 应用入口
│   └── style.css                   # 全局样式
├── index.html                      # HTML 模板
├── package.json                    # 项目配置
├── vite.config.ts                  # Vite 配置
├── tsconfig.json                   # TypeScript 配置
└── README.md                       # 项目文档
```

## 许可证

MIT