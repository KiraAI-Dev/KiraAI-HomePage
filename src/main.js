import { createApp } from 'vue'
import App from './App.vue'
import { i18n, applyLocaleMeta } from './i18n/index.js'
import './style.css'

const app = createApp(App).use(i18n)
let observer

app.directive('reveal', {
  mounted(el) {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    observer ??= new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.removeAttribute('data-reveal-pending')
        observer.unobserve(entry.target)
      }
    })
    observer.observe(el)
    el.setAttribute('data-reveal-pending', '')
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
})

app.mount('#app')
applyLocaleMeta()
