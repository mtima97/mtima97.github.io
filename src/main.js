import { createPinia } from 'pinia'
import { createApp } from 'vue'
import { toast } from 'vue3-toastify'

import '@/assets/main.scss'
import { normalizeDateString } from '@/utils/numbers.js'

import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

app.config.errorHandler = (err, instance, info) => {
    toast.error(err?.message ?? info)
}

app.directive('date', (el, binding) => {
    el.textContent = normalizeDateString(binding.value)
})
    .use(pinia)
    .mount('#app')
