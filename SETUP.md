# 项目设置和使用指南

## 项目概述

这是一个基于Vue 3 + TypeScript + Vite的NPM包组件动态加载器，可以在浏览器中实时加载和预览任何npm包中的Vue组件。

## 文件结构

```
vue-ui-dynamic-loader/
├── src/
│   ├── components/
│   │   └── DynamicComponent.vue    # 动态组件包装器
│   ├── utils/
│   │   └── packageLoader.ts        # CDN包加载工具
│   ├── App.vue                     # 主应用界面
│   ├── main.ts                     # 应用入口
│   └── style.css                   # 全局样式
├── public/
│   └── vite.svg                    # 图标
├── package.json                    # 项目配置和依赖
├── vite.config.ts                  # Vite配置
├── tsconfig.json                   # TypeScript配置
├── tsconfig.node.json              # Node配置
├── index.html                      # HTML模板
├── README.md                       # 详细文档
├── SETUP.md                        # 设置指南
├── start.sh                        # 启动脚本
└── test.html                       # 测试页面
```

## 已安装的依赖

```
vue@^3.4.0
@vitejs/plugin-vue@^5.0.0
typescript@~5.4.0
vite@^5.0.0
vue-tsc@^1.8.0
```

## 使用方法

### 1. 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:5173 启动。

### 2. 构建生产版本

```bash
npm run build
```

### 3. 预览生产版本

```bash
npm run preview
```

## 核心功能实现

### 动态组件加载机制

```typescript
// 从ESM CDN加载Vue组件
export async function loadComponentFromCDN(
  packageName: string,
  componentName?: string,
  version?: string
): Promise<any> {
  const versionPart = version ? `@${version}` : ''
  const cdnUrl = `https://esm.sh/${packageName}${versionPart}`
  const module = await import(/* @vite-ignore */ cdnUrl)
  
  // 获取组件
  let component: any
  if (componentName) {
    component = module[componentName]
  } else {
    component = module.default || module
  }
  
  return component
}
```

### Tab管理功能

- 支持多个Tab同时加载不同组件
- 可以添加、删除和切换Tab
- 每个Tab独立保存组件状态

### 快速测试示例

内置三个快速测试按钮：
1. QR码扫描组件 (vue-qrcode-reader)
2. VueUse工具组件 (@vueuse/components)
3. Emoji选择器 (vue3-emoji-picker)

### 推荐测试包列表

提供6个推荐的测试包，分为三类：
1. 简单展示组件
2. 交互组件
3. 功能组件

## 技术特点

1. **浏览器端实时加载**：无需服务器编译，直接在浏览器中加载npm包
2. **ESM CDN支持**：使用esm.sh作为CDN服务
3. **TypeScript安全**：完整的类型检查和错误处理
4. **响应式设计**：支持移动端和桌面端适配
5. **用户体验优化**：直观的界面和操作流程

## 注意事项

1. 只能加载支持ESM格式的npm包
2. 需要网络连接访问esm.sh CDN
3. 某些包可能需要CORS配置
4. 建议使用特定版本号以确保稳定性

## 下一步工作

1. 将项目push到GitHub仓库
2. 添加更多测试示例
3. 优化错误处理和用户提示
4. 添加组件属性配置界面
5. 支持组件间通信测试