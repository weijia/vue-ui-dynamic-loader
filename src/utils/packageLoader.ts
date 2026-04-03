/**
 * NPM包动态加载工具
 * 使用ESM CDN (esm.sh)在浏览器中实时加载Vue组件
 */

interface PackageInfo {
  name: string
  version?: string
  componentName?: string
}

/**
 * 从ESM CDN加载Vue组件
 * @param packageName NPM包名
 * @param componentName 组件名（可选，如果不指定则使用默认导出）
 * @param version 版本号（可选，留空使用最新版本）
 * @returns Promise<Vue组件>
 */
export async function loadComponentFromCDN(
  packageName: string,
  componentName?: string,
  version?: string
): Promise<any> {
  try {
    // 构建CDN URL
    const versionPart = version ? `@${version}` : ''
    const cdnUrl = `https://esm.sh/${packageName}${versionPart}`
    
    console.log(`正在从CDN加载: ${cdnUrl}`)
    
    // 动态导入包
    const module = await import(/* @vite-ignore */ cdnUrl)
    
    // 获取组件
    let component: any
    if (componentName) {
      // 如果指定了组件名，从模块导出中获取
      component = module[componentName]
      if (!component) {
        throw new Error(`在包 ${packageName} 中未找到组件 ${componentName}`)
      }
    } else {
      // 如果没有指定组件名，使用默认导出
      component = module.default || module
    }
    
    if (!component) {
      throw new Error(`包 ${packageName} 没有导出任何组件`)
    }
    
    console.log(`组件加载成功:`, component)
    return component
    
  } catch (error) {
    console.error('组件加载失败:', error)
    throw new Error(`加载组件失败: ${error.message}`)
  }
}

/**
 * 验证包名格式
 * @param packageName 包名
 * @returns 是否有效
 */
export function validatePackageName(packageName: string): boolean {
  if (!packageName) return false
  
  // 基本的包名验证
  const npmPackageRegex = /^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/
  return npmPackageRegex.test(packageName)
}

/**
 * 获取推荐的测试包列表
 */
export function getRecommendedPackages(): PackageInfo[] {
  return [
    {
      name: 'vue-loading-overlay',
      componentName: 'Loading'
    },
    {
      name: 'vue-toastification',
      componentName: 'Toast'
    },
    {
      name: 'v-calendar',
      componentName: 'Calendar'
    },
    {
      name: '@vueuse/components',
      componentName: 'OnClickOutside'
    },
    {
      name: 'vue-qrcode-reader',
      componentName: 'QrcodeStream'
    },
    {
      name: 'vue3-emoji-picker',
      componentName: 'EmojiPicker'
    }
  ]
}

/**
 * 检查包是否支持ESM
 * @param packageName 包名
 * @returns Promise<boolean>
 */
export async function checkESMSupport(packageName: string): Promise<boolean> {
  try {
    const testUrl = `https://esm.sh/${packageName}`
    const response = await fetch(testUrl)
    return response.ok
  } catch (error) {
    return false
  }
}

/**
 * 获取包的可用版本列表
 * @param packageName 包名
 * @returns Promise<string[]> 版本列表
 */
export async function getPackageVersions(packageName: string): Promise<string[]> {
  try {
    // 使用npm registry API获取版本信息
    const registryUrl = `https://registry.npmjs.org/${packageName}`
    const response = await fetch(registryUrl)
    
    if (!response.ok) {
      throw new Error(`无法获取包 ${packageName} 的信息`)
    }
    
    const data = await response.json()
    const versions = Object.keys(data.versions || {})
    
    // 返回最近的10个版本
    return versions.slice(-10).reverse()
  } catch (error) {
    console.error('获取版本失败:', error)
    return []
  }
}