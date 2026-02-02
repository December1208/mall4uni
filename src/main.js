import {
  createSSRApp
} from 'vue'
import App from './App.vue'

// 开发/打包后可在浏览器控制台查看当前环境变量（调试用，上线可删）
if (typeof window !== 'undefined') {
  console.log('[env] VITE_APP_RESOURCES_URL:', import.meta.env.VITE_APP_RESOURCES_URL)
  console.log('[env] VITE_APP_BASE_API:', import.meta.env.VITE_APP_BASE_API)
  console.log('[env] VITE_APP_ENV:', import.meta.env.VITE_APP_ENV)
}

export function createApp () {
  const app = createSSRApp(App)
  return {
    app
  }
}
