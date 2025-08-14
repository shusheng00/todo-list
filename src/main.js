// src/main.js
import Vue from 'vue'
import App from './App.vue'
import bus from './bus.js'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

// 将bus添加到Vue原型中
Vue.prototype.$bus = bus

// 使用ElementUI插件
Vue.use(ElementUI)

// 创建Vue实例
new Vue({
  render: h => h(App),
}).$mount('#app')