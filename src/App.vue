<template>
  <div class="app-container">
    <header>
      <h1>NPM包组件动态加载器</h1>
      <p class="subtitle">基于 Vue 3 + TypeScript + Vite 的动态组件加载应用</p>
    </header>

    <main>
      <div class="input-section">
        <div class="input-group">
          <label for="package-name">NPM包名:</label>
          <input 
            id="package-name" 
            v-model="packageName" 
            placeholder="例如: vue-qrcode-reader" 
            type="text"
          />
        </div>

        <div class="input-group">
          <label for="component-name">组件名:</label>
          <input 
            id="component-name" 
            v-model="componentName" 
            placeholder="例如: QrcodeStream" 
            type="text"
          />
        </div>

        <div class="input-group">
          <label for="version">版本号:</label>
          <input 
            id="version" 
            v-model="version" 
            placeholder="例如: 3.0.0 (留空使用最新版本)" 
            type="text"
          />
        </div>

        <button @click="loadComponent" class="load-button">
          加载组件
        </button>

        <div class="quick-test-section">
          <h3>快速测试示例</h3>
          <div class="quick-test-buttons">
            <button @click="testQRCodeReader" class="test-button">
              QR码扫描组件
            </button>
            <button @click="testVueUse" class="test-button">
              VueUse工具组件
            </button>
            <button @click="testEmojiPicker" class="test-button">
              Emoji选择器
            </button>
          </div>
        </div>
      </div>

      <div class="components-section">
        <div class="tab-header">
          <button 
            v-for="(tab, index) in tabs" 
            :key="tab.id"
            @click="selectTab(index)"
            :class="{ active: selectedTabIndex === index }"
          >
            {{ tab.name }}
          </button>
          <button @click="addNewTab" class="add-tab">
            + 新Tab
          </button>
          <button @click="removeCurrentTab" class="remove-tab" v-if="tabs.length > 1">
            × 删除Tab
          </button>
        </div>

        <div class="tab-content">
          <div v-if="selectedTab && selectedTab.component" class="component-container">
            <DynamicComponent 
              :component="selectedTab.component" 
              :props="selectedTab.props"
            />
          </div>
          <div v-else class="empty-state">
            <p>请加载一个组件来预览</p>
          </div>
        </div>
      </div>

      <div class="recommended-section">
        <h3>推荐测试包</h3>
        <div class="recommended-list">
          <div class="package-card">
            <h4>简单展示组件</h4>
            <p><strong>vue-loading-overlay</strong> - Loading组件</p>
            <p><strong>vue-toastification</strong> - Toast组件</p>
          </div>
          <div class="package-card">
            <h4>交互组件</h4>
            <p><strong>v-calendar</strong> - Calendar组件</p>
            <p><strong>@vueuse/components</strong> - OnClickOutside组件</p>
          </div>
          <div class="package-card">
            <h4>功能组件</h4>
            <p><strong>vue-qrcode-reader</strong> - QrcodeStream组件</p>
            <p><strong>vue3-emoji-picker</strong> - EmojiPicker组件</p>
          </div>
        </div>
      </div>
    </main>

    <footer>
      <p class="footer-text">使用ESM CDN (esm.sh)实时加载任何npm包中的Vue组件</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import DynamicComponent from './components/DynamicComponent.vue'
import { loadComponentFromCDN } from './utils/packageLoader'

// 输入状态
const packageName = ref('')
const componentName = ref('')
const version = ref('')

// Tab管理
interface Tab {
  id: string
  name: string
  component: any | null
  props: Record<string, any>
}

const tabs = ref<Tab[]>([
  { id: 'tab1', name: 'Tab 1', component: null, props: {} }
])
const selectedTabIndex = ref(0)

const selectedTab = computed(() => tabs.value[selectedTabIndex.value])

// 加载组件
const loadComponent = async () => {
  if (!packageName.value) {
    alert('请输入NPM包名')
    return
  }

  try {
    const component = await loadComponentFromCDN(packageName.value, componentName.value, version.value)
    
    // 更新当前tab
    tabs.value[selectedTabIndex.value].component = component
    tabs.value[selectedTabIndex.value].name = `${packageName.value}:${componentName.value || '默认'}`
    
    alert('组件加载成功！')
  } catch (error) {
    alert(`组件加载失败: ${error.message}`)
  }
}

// 快速测试示例
const testQRCodeReader = () => {
  packageName.value = 'vue-qrcode-reader'
  componentName.value = 'QrcodeStream'
  version.value = ''
  loadComponent()
}

const testVueUse = () => {
  packageName.value = '@vueuse/components'
  componentName.value = 'OnClickOutside'
  version.value = ''
  loadComponent()
}

const testEmojiPicker = () => {
  packageName.value = 'vue3-emoji-picker'
  componentName.value = 'EmojiPicker'
  version.value = ''
  loadComponent()
}

// Tab操作
const selectTab = (index: number) => {
  selectedTabIndex.value = index
}

const addNewTab = () => {
  const newTabId = `tab${tabs.value.length + 1}`
  tabs.value.push({
    id: newTabId,
    name: `Tab ${tabs.value.length + 1}`,
    component: null,
    props: {}
  })
  selectedTabIndex.value = tabs.value.length - 1
}

const removeCurrentTab = () => {
  if (tabs.value.length > 1) {
    tabs.value.splice(selectedTabIndex.value, 1)
    if (selectedTabIndex.value >= tabs.value.length) {
      selectedTabIndex.value = tabs.value.length - 1
    }
  }
}
</script>

<style scoped>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

header {
  text-align: center;
  margin-bottom: 30px;
}

h1 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 1.2rem;
  color: #666;
}

.input-section {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.input-group {
  margin-bottom: 15px;
}

.input-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
}

.input-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
}

.load-button {
  background-color: #4CAF50;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.load-button:hover {
  background-color: #45a049;
}

.quick-test-section {
  margin-top: 20px;
}

.quick-test-section h3 {
  margin-bottom: 15px;
  color: #333;
}

.quick-test-buttons {
  display: flex;
  gap: 10px;
}

.test-button {
  background-color: #2196F3;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.test-button:hover {
  background-color: #0b7dda;
}

.components-section {
  margin-bottom: 30px;
}

.tab-header {
  display: flex;
  gap: 5px;
  margin-bottom: 20px;
  border-bottom: 1px solid #ddd;
  padding-bottom: 10px;
}

.tab-header button {
  padding: 8px 16px;
  background-color: #f0f0f0;
  border: 1px solid #ddd;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-header button.active {
  background-color: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.add-tab {
  background-color: #9C27B0;
  color: white;
}

.remove-tab {
  background-color: #F44336;
  color: white;
}

.tab-content {
  min-height: 300px;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 20px;
}

.component-container {
  width: 100%;
  height: 100%;
}

.empty-state {
  text-align: center;
  padding: 50px;
  color: #666;
}

.recommended-section h3 {
  margin-bottom: 15px;
  color: #333;
}

.recommended-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.package-card {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.package-card h4 {
  margin-bottom: 10px;
  color: #333;
}

.package-card p {
  margin-bottom: 5px;
  color: #555;
}

.footer-text {
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  margin-top: 30px;
}
</style>