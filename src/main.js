import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css' // 引入 Element Plus 样式
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(ElementPlus) // 注册 Element Plus 组件
app.use(router)
app.mount('#app')