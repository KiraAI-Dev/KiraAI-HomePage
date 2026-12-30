<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, Copy, Sparkles, X } from '@lucide/vue'

const { t } = useI18n()
const dialog = ref(null)
const method = ref('auto')
const status = ref('')
const prompt = computed(() => t(`install.${method.value}Prompt`, {
  url: 'https://docs.kira-ai.top/install.md',
}))

async function copy() {
  const value = prompt.value
  try {
    await navigator.clipboard.writeText(value)
    if (value === prompt.value) status.value = 'copied'
  } catch {
    if (value === prompt.value) status.value = 'failed'
  }
}
</script>

<template>
  <button class="btn btn-ghost" @click="dialog.showModal()" aria-haspopup="dialog">
    <Sparkles :size="16" aria-hidden="true" />{{ t('install.title') }}
  </button>
  <Teleport to="body">
    <dialog ref="dialog" aria-labelledby="install-title" @close="status = ''">
      <header>
        <Sparkles :size="21" aria-hidden="true" />
        <h2 id="install-title">{{ t('install.title') }}</h2>
        <button class="close" :aria-label="t('install.close')" @click="dialog.close()">
          <X :size="20" aria-hidden="true" />
        </button>
      </header>
      <p>{{ t('install.hint') }}</p>
      <div class="methods" role="group" :aria-label="t('install.method')">
        <button v-for="id in ['auto', 'local', 'docker']" :key="id"
          :aria-pressed="method === id" @click="method = id; status = ''">
          {{ t('install.' + id) }}
        </button>
      </div>
      <div class="prompt">{{ prompt }}</div>
      <button class="btn btn-primary" @click="copy">
        <Check v-if="status === 'copied'" :size="16" aria-hidden="true" />
        <Copy v-else :size="16" aria-hidden="true" />
        <span aria-live="polite">{{ t(status === 'copied' ? 'install.copied' : 'install.copy') }}</span>
      </button>
      <p v-if="status === 'failed'" role="alert">{{ t('install.failed') }}</p>
      <a :href="t('docs_url') + 'deployment/ai.html'" target="_blank" rel="noopener">
        {{ t('install.guide') }} ↗
      </a>
    </dialog>
  </Teleport>
</template>

<style scoped>
button { font-family: inherit; }
button:focus-visible, a:focus-visible { outline: 2px solid var(--sky); outline-offset: 3px; }
dialog {
  margin: auto;
  width: min(480px, 92vw);
  padding: clamp(18px, 5vw, 30px);
  background: var(--bg-soft);
  border: 1px solid var(--border);
  border-radius: 24px;
  color: var(--text);
  font-size: 15px;
}
dialog::backdrop { background: #030309b8; backdrop-filter: blur(6px); }
header, .methods { display: flex; align-items: center; gap: 8px; }
header, a { color: var(--violet); }
h2 { font-size: 20px; color: var(--text); }
p { margin-top: 12px; color: var(--text-dim); }
.methods { margin-top: 20px; flex-wrap: wrap; }
.close, .methods button {
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  background: var(--surface);
  color: inherit;
  border-radius: 20px;
  padding: 8px;
  cursor: pointer;
}
.close { margin-left: auto; }
.methods button { flex: auto; font-size: 14px; }
.close:hover, .methods button:hover { background: var(--surface-hover); }
.methods button[aria-pressed=true] { border-color: var(--violet); background: #a78bfa22; }
.prompt {
  margin: 16px 0;
  padding: 16px;
  background: var(--bg);
  border-radius: var(--radius);
  overflow-wrap: anywhere;
  user-select: all;
}
dialog .btn { width: 100%; justify-content: center; }
a { display: block; text-align: center; margin-top: 16px; }
a:hover { text-decoration: underline; }
</style>
