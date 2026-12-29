<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  AtSign, AudioLines, Bell, BookOpen, Braces, ChevronDown, Clock, Cpu, Download,
  FileText, Film, Forward, Image, Link, Link2,
  AlarmClock, ArrowUpRight, CodeXml, Globe, LogOut, MessageCircleMore, Phone, Presentation, Puzzle,
  Pointer, Reply, Search, Smile, SquareTerminal, Sticker, Sun, Type, X,
} from '@lucide/vue'
import { SUPPORTED_LOCALES } from '../i18n'
import { LINKS } from '../links'

const props = defineProps({ feature: { type: String, required: true } })
const { t, locale } = useI18n()

const menu = {
  webui: Presentation,
  provider: Link,
  adapter: Link2,
  plugin: Puzzle,
  message: MessageCircleMore,
}

function label(key) {
  if (['provider', 'plugin'].includes(key)) return t(`features.items.${key}.tab`)
  return t(`features.preview.${key}`)
}

const stats = [
  { key: 'uptime', value: '01:30:00', icon: Clock, color: '#60a5fa' },
  { key: 'messages', value: '246', icon: MessageCircleMore, color: '#34d399' },
  { key: 'adapter', value: '2 / 2', icon: SquareTerminal, color: '#a78bfa' },
  { key: 'memory', value: '368 MB', icon: Cpu, color: '#fbbf24' },
]

const providers = [
  { key: 'chatgpt', icon: 'openai.svg' },
  { key: 'modelscope', icon: 'modelscope.svg' },
  { key: 'gptsovits', icon: 'gptsovits.svg' },
  { key: 'volcengine', icon: 'volcengine.svg' },
  { key: 'deepseek', icon: 'deepseek.svg' },
  { key: 'anthropic', icon: 'anthropic.svg' },
  { key: 'aliyun_bailian', icon: 'aliyun_bailian.svg' },
  { key: 'openai', icon: 'openai.svg' },
  { key: 'siliconflow_cn', icon: 'siliconflow_cn.svg' },
  { key: 'typesafe', icon: 'typesafe.png' },
]

const adapters = ['bilibili', 'discord', 'qq', 'qq_official', 'telegram', 'weixin_oc']
  .map(key => ({ key, icon: key + '.svg' }))

const pickers = {
  provider: { folder: 'providers', items: providers },
  adapter: { folder: 'adapters', items: adapters },
}

const picker = computed(() => pickers[props.feature])

const plugins = [
  { id: 56, key: 'phone', icon: Phone, color: '#5eead4' },
  { id: 29, key: 'reminder', icon: AlarmClock, color: 'var(--pink)' },
  { id: 20, key: 'browser', icon: Globe, color: 'var(--sky)' },
  { id: 76, key: 'code', icon: CodeXml, color: 'var(--violet)' },
]

const segmentRows = [
  { text: Type, at: AtSign, reply: Reply, forward: Forward },
  { image: Image, record: AudioLines, video: Film, file: FileText, json: Braces },
  { emoji: Smile, sticker: Sticker, poke: Pointer, notice: Bell },
]
</script>

<template>
  <div v-if="picker" class="preview picker" aria-hidden="true">
    <div class="picker-title">{{ label(picker.folder + '.title') }}<X /></div>
    <div class="search"><Search />{{ label(picker.folder + '.search') }}</div>
    <div class="picker-grid" :class="picker.folder">
      <div v-for="{ key, icon } in picker.items" :key="key" class="picker-item">
        <img :src="`/${picker.folder}/${icon}`" alt="" />
        <div>
          <b>{{ label(`${picker.folder}.${key}.name`) }}</b>
          <span>{{ label(`${picker.folder}.${key}.desc`) }}</span>
        </div>
      </div>
    </div>
  </div>
  <div v-else-if="feature === 'message'" class="segments" role="list">
    <div v-for="(row, index) in segmentRows" :key="index" role="presentation">
      <span v-for="(icon, key) in row" :key="key" role="listitem">
        <component :is="icon" aria-hidden="true" />
        {{ label(`segments.${key}`) }}
      </span>
    </div>
  </div>
  <div v-else-if="feature === 'plugin'" class="plugins">
    <a
      v-for="{ id, key, icon, color } in plugins"
      :key="id"
      class="card"
      :href="LINKS.plugins + 'plugins/' + id"
      target="_blank"
      rel="noopener"
    >
      <component :is="icon" class="plugin-icon" :style="{ color }" aria-hidden="true" />
      <ArrowUpRight class="external" aria-hidden="true" />
      <strong>{{ label(`plugins.${key}.name`) }}</strong>
      <span>{{ label(`plugins.${key}.desc`) }}</span>
    </a>
  </div>
  <div v-else class="preview" aria-hidden="true">
    <aside>
      <strong>KiraAI</strong>
      <div v-for="(icon, key) in menu" :key="key" :class="{ active: key === feature }">
        <component :is="icon" />{{ label(key) }}
      </div>
      <footer>{{ SUPPORTED_LOCALES.find(item => item.code === locale)?.name }}<ChevronDown /></footer>
    </aside>
    <div class="workspace">
      <header>
        <strong>{{ label(feature) }}</strong>
        <Download /><BookOpen /><Sun /><LogOut />
      </header>

      <div class="dashboard">
        <div v-for="stat in stats" :key="stat.key" class="tile stat">
          <div>{{ label(stat.key) }}<strong>{{ stat.value }}</strong></div>
          <component :is="stat.icon" :style="{ color: stat.color }" />
        </div>
        <div class="charts">
          <div class="tile">
            <b>{{ label('trend') }}</b>
            <svg viewBox="0 0 320 160" class="trend">
              <path d="M0 130 Q22 70 38 66 T60 47 C78 12 72 160 88 54 S108 56 124 90 S138 152 166 155 S196 112 207 135 S225 147 241 107 S265 67 278 120 S294 18 320 139" fill="none" stroke="#3b82f6" stroke-width="3" />
            </svg>
            <small><span v-for="time in ['00:00', '06:00', '12:00', '18:00']" :key="time">{{ time }}</span></small>
          </div>
          <div class="tile">
            <b>{{ label('platforms') }}</b>
            <div class="donut"></div>
            <small class="legend">QQ</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.preview {
  container-type: inline-size;
  width: 100%;
  aspect-ratio: 1.78;
  display: grid;
  grid-template-columns: 22% 78%;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid #ffffff20;
  background: #16161a;
  color: #f3f4f6;
  box-shadow: 0 18px 60px #0004;
  user-select: none;
}

aside, .workspace {
  font-size: 1.85cqw;
  line-height: 1.45;
}

.lucide {
  width: 1.16em;
  height: 1.16em;
}

aside, header {
  background: #131315;
  color: #cbd5e1;
}

aside {
  display: flex;
  flex-direction: column;
  gap: 0.7cqw;
  padding: 1.6cqw;
  border-right: 1px solid #ffffff10;
}

strong {
  display: block;
  font-size: 2.36cqw;
  color: #f9fafb;
}

aside strong {
  padding: 0.6cqw 1cqw 1.8cqw;
  font-size: 2.9cqw;
}

aside div, footer, header, .stat, small {
  display: flex;
  align-items: center;
  gap: 1.25cqw;
}

aside div, footer {
  padding: 1.4cqw 1cqw;
  border-radius: 0.9cqw;
}

.active {
  color: #93c5fd;
  background: #1e3255;
  font-weight: 700;
}

.active::after {
  content: '';
  margin-left: auto;
  width: 0.75cqw;
  height: 0.75cqw;
  border-radius: 50%;
  background: #3b82f6;
}

footer {
  margin-top: auto;
  justify-content: space-between;
  background: #1d2531;
}

header {
  height: 7.3cqw;
  padding: 0 2.2cqw;
  gap: 2cqw;
  border-bottom: 1px solid #ffffff0d;
}

header strong {
  margin-right: auto;
}

.dashboard {
  display: grid;
  padding: 2cqw;
  gap: 1.5cqw;
}

.dashboard {
  grid-template-columns: repeat(4, 1fr);
}

.tile {
  background: #1d2531;
  border: 1px solid #ffffff0d;
  border-radius: 1cqw;
  padding: 1.8cqw;
  box-shadow: 0 0.6cqw 1.6cqw #0002;
}

.stat {
  padding: 1.2cqw;
  height: 10.5cqw;
  justify-content: space-between;
  gap: 0;
  font-size: 1.55cqw;
  color: #cbd5e1;
}

.stat .lucide {
  width: 4.3cqw;
  height: 4.3cqw;
  padding: 1cqw;
  border-radius: 50%;
  background: color-mix(in srgb, currentColor 16%, transparent);
}

.charts {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 1.5cqw;
}

.trend {
  display: block;
  width: 100%;
  margin: 2cqw 0 1cqw;
  background: repeating-linear-gradient(#ffffff0d 0 1px, transparent 1px 20%);
}

small {
  color: #aab5c6;
  justify-content: space-between;
  font-size: 1.45cqw;
}

.donut {
  width: 17cqw;
  height: 17cqw;
  margin: 2.6cqw auto;
  border: 3.3cqw solid #e74c3c;
  border-radius: 50%;
}

.legend {
  justify-content: center;
}

.legend::before {
  content: '';
  width: 3cqw;
  height: 1.5cqw;
  border-radius: 0.4cqw;
  background: #e74c3c;
}

.picker {
  display: flex;
  flex-direction: column;
  background: #111827;
}

.picker-title, .search, .picker-item {
  display: flex;
  align-items: center;
  gap: 1.4cqw;
}

.picker-title {
  justify-content: space-between;
  padding: 1.45cqw 2.5cqw;
  border-bottom: 1px solid #313a49;
  font-size: 2.4cqw;
  font-weight: 700;
  line-height: 1.2;
}

.picker-title .lucide {
  color: #6b7280;
}

.search, .picker-item {
  background: #1b2433;
  border: 1px solid #303948;
  border-radius: 1.4cqw;
}

.search {
  margin: 1.6cqw 2cqw;
  padding: 0 1.5cqw;
  height: 4.6cqw;
  border-radius: 1cqw;
  color: #9ca3af;
  font-size: 1.9cqw;
}

.picker-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25cqw 1.6cqw;
  padding: 0 2cqw 1.6cqw;
}

.picker-item {
  padding-inline: 1.5cqw;
  font-size: 2cqw;
  line-height: 1.35;
}

.picker-item img {
  width: 5cqw;
  height: 5cqw;
  padding: 0.8cqw;
  border: 1px solid #313a49;
  border-radius: 1cqw;
  background: #111827;
}

.picker-item div {
  min-width: 0;
}

.picker-item span {
  display: block;
  margin-top: 0.35cqw;
  font-size: 1.65cqw;
  color: #b1bac7;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.picker-grid.adapters .picker-item {
  font-size: 2.3cqw;
}

.picker-grid.adapters img {
  width: 6.5cqw;
  height: 6.5cqw;
}

.plugins {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(10px, 1.4vw, 18px);
  background: radial-gradient(ellipse, #818cf81a, transparent 72%);
}

.plugins .card {
  position: relative;
  padding: clamp(14px, 2vw, 26px);
  outline-offset: 4px;
}

.plugins .plugin-icon {
  width: 44px;
  height: 44px;
  padding: 10px;
  border-radius: 14px;
  background: color-mix(in srgb, currentColor 12%, transparent);
}

.plugins .external {
  position: absolute;
  top: 18px;
  right: 18px;
  color: var(--text-dim);
}

.plugins strong {
  display: block;
  margin: 12px 0 4px;
  font-size: clamp(15px, 1.5vw, 19px);
}

.plugins span {
  color: var(--text-dim);
  font-size: 14px;
  line-height: 1.5;
}

.segments {
  container-type: inline-size;
  width: 100%;
  aspect-ratio: 1.78;
  display: grid;
  align-content: center;
  gap: 4%;
  background: radial-gradient(ellipse, #818cf81a, transparent 72%);
}

.segments > div {
  display: flex;
  justify-content: center;
  gap: 2cqw;
}

.segments span {
  width: 18cqw;
  height: 16cqw;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 1.4cqw;
  font-size: clamp(10px, 2.5cqw, 17px);
  font-weight: 600;
  border-radius: 2.8cqw;
  border: 1px solid var(--border);
  background: var(--surface);
}

.segments .lucide {
  width: 4.8cqw;
  height: 4.8cqw;
  color: var(--violet);
}

.segments span:nth-child(2) .lucide { color: var(--sky); }
.segments span:nth-child(3) .lucide { color: #5eead4; }
.segments span:nth-child(4) .lucide { color: var(--pink); }
.segments span:nth-child(5) .lucide { color: #fbbf24; }
</style>
