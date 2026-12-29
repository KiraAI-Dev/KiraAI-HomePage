<script setup>
import { ref } from 'vue'
import FeaturePreview from './FeaturePreview.vue'
import { LINKS } from '../links'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, BrainCircuit, MessagesSquare, Monitor, Plug, Puzzle } from '@lucide/vue'

const { t } = useI18n()

const features = [
  { key: 'webui', icon: Monitor },
  { key: 'provider', icon: BrainCircuit, guide: 'development/providers.html' },
  { key: 'message', icon: MessagesSquare },
  { key: 'plugin', icon: Puzzle, href: LINKS.plugins, action: 'community.channels.plugins.action' },
  { key: 'adapter', icon: Plug, guide: 'development/adapters.html' },
]

const selected = ref(0)

function navigate(event) {
  const last = features.length - 1
  const destinations = {
    ArrowLeft: selected.value === 0 ? last : selected.value - 1,
    ArrowRight: selected.value === last ? 0 : selected.value + 1,
    Home: 0,
    End: last,
  }
  const index = destinations[event.key]
  if (index === undefined) return
  event.preventDefault()
  selected.value = index
  event.currentTarget.children[index].focus()
}
</script>

<template>
  <section id="features" class="section">
    <div class="container">
      <div v-reveal class="reveal">
        <span class="section-tag">Features</span>
        <h2 class="section-title">{{ t('features.title') }}</h2>
        <p class="section-desc">{{ t('features.desc') }}</p>
      </div>

      <div v-reveal class="showcase reveal">
        <div class="tabs" role="tablist" :aria-label="t('nav.features')" @keydown="navigate">
          <button
            v-for="(feature, index) in features"
            :id="'tab-' + feature.key"
            :key="feature.key"
            type="button"
            role="tab"
            :aria-controls="'panel-' + feature.key"
            :aria-selected="selected === index"
            :tabindex="selected === index ? 0 : -1"
            @click="selected = index"
          >
            <component :is="feature.icon" :size="19" aria-hidden="true" />
            {{ t(`features.items.${feature.key}.tab`) }}
          </button>
        </div>
        <article
          v-for="(feature, index) in features"
          v-show="selected === index"
          :id="'panel-' + feature.key"
          :key="feature.key"
          role="tabpanel"
          :aria-labelledby="'tab-' + feature.key"
          tabindex="0"
        >
          <div>
            <h3>{{ t(`features.items.${feature.key}.title`) }}</h3>
            <p>{{ t(`features.items.${feature.key}.desc`) }}</p>
            <a
              v-if="feature.guide || feature.href"
              class="feature-guide"
              :href="feature.href || t('docs_url') + feature.guide"
              target="_blank"
              rel="noopener"
            >
              {{ t(feature.action || `features.items.${feature.key}.guide`) }}
              <ArrowUpRight :size="17" aria-hidden="true" />
            </a>
          </div>
          <FeaturePreview v-if="selected === index" :feature="feature.key" />
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.showcase {
  margin-top: 42px;
}

.tabs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}

button {
  flex: 1 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 14px 16px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
  color: var(--text-dim);
  font: 600 15px var(--font);
  cursor: pointer;
}

button:hover {
  color: var(--text);
}

button[aria-selected="true"] {
  color: #d9d6ff;
  background: rgba(129, 140, 248, 0.18);
  border-color: rgba(167, 139, 250, 0.5);
}

:focus-visible {
  outline: 2px solid var(--sky);
  outline-offset: -2px;
}

article {
  display: grid;
  grid-template-columns: 1fr 2fr;
  align-items: center;
  gap: 6%;
  padding-top: 36px;
}

h3 {
  font-size: clamp(23px, 3vw, 32px);
  line-height: 1.3;
}

p {
  margin-top: 16px;
  color: var(--text-dim);
  line-height: 1.85;
}

.feature-guide {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 18px;
  color: var(--violet);
  font-size: 15px;
  font-weight: 600;
  outline-offset: 4px;
}

.feature-guide:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 760px) {
  article {
    grid-template-columns: 1fr;
    gap: 24px;
    padding-top: 24px;
  }

  button {
    padding: 14px 12px;
    font-size: 14px;
  }
}
</style>
