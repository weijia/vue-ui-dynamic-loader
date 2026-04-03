#!/bin/bash

echo "=== NPM包组件动态加载器 ==="
echo "基于Vue 3 + TypeScript + Vite的动态组件加载应用"
echo ""

# 检查node版本
echo "检查Node.js版本..."
node --version

# 检查npm版本
echo "检查npm版本..."
npm --version

# 安装依赖
echo "安装依赖..."
npm install --legacy-peer-deps

# 启动开发服务器
echo "启动开发服务器..."
npm run dev

echo ""
echo "应用已启动！"
echo "请访问: http://localhost:5173"
echo ""
echo "功能特性："
echo "1. 动态加载任何npm包中的Vue组件"
echo "2. 支持指定组件名称和版本号"
echo "3. Tab标签页管理多个组件"
echo "4. 从ESM CDN (esm.sh)实时加载包"
echo "5. 响应式设计，支持移动端和桌面端"