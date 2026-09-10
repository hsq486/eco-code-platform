<script setup>
// ============================================================
// GreenAi.vue —— 绿法AI 专题页（模拟 AI 交互演示）
// 结构：Banner → 主题介绍（能力卡片）→ AI 对话区（历史侧栏 + 对话窗口）
//       → 使用说明 / 免责声明
// 说明：所有回复均为预设内容，打字机效果模拟流式输出，不连接真实接口
// ============================================================
import { ref, reactive, computed, watch, nextTick, onUnmounted } from 'vue'
import {
  aiProfile,
  aiCapabilities,
  qaList,
  welcomeMessage,
  buildFallbackAnswer,
  aiNotes,
} from '@/config/greenAiConfig'

// ---------- 对话状态 ----------
const messages = ref([{ ...welcomeMessage }])
const userInput = ref('')
const isThinking = ref(false) // “正在输入”三点动画
const isStreaming = ref(false) // 流式输出中，锁定输入
const activeSessionId = ref(null)
const showHistoryMobile = ref(false) // 移动端历史抽屉

let thinkTimer = null
let streamTimer = null

// 历史记录（预置问答作为会话历史）
const historySessions = computed(() =>
  qaList.map((q) => ({ id: q.id, title: q.shortTitle, category: q.category }))
)

// ---------- 滚动到底部 ----------
const chatBody = ref(null)
const scrollToBottom = () => {
  nextTick(() => {
    const el = chatBody.value
    if (el) el.scrollTop = el.scrollHeight
  })
}
watch(messages, scrollToBottom, { deep: true })

// ---------- 关键词匹配预设问答 ----------
function matchQuestion(text) {
  const t = text.replace(/\s/g, '')
  let best = null
  let bestScore = 0
  for (const qa of qaList) {
    let score = 0
    for (const kw of qa.keywords) {
      if (t.includes(kw)) score += kw.length // 命中关键词越长权重越高
    }
    if (score > bestScore) {
      bestScore = score
      best = qa
    }
  }
  return bestScore >= 2 ? best : null
}

// ---------- 发送提问 ----------
function sendQuestion(rawText) {
  const q = (rawText ?? userInput.value).trim()
  if (!q || isThinking.value || isStreaming.value) return

  messages.value.push({ role: 'user', text: q })
  userInput.value = ''
  activeSessionId.value = null
  isThinking.value = true
  scrollToBottom()

  const hit = matchQuestion(q)
  const answer = hit ? hit.answer : buildFallbackAnswer(q)

  // 模拟“思考中”延迟，然后开始流式输出
  clearTimeout(thinkTimer)
  thinkTimer = setTimeout(() => {
    isThinking.value = false
    isStreaming.value = true
    const aiMsg = reactive({ role: 'ai', text: '' })
    messages.value.push(aiMsg)

    let i = 0
    clearInterval(streamTimer)
    streamTimer = setInterval(() => {
      aiMsg.text += answer[i]
      i++
      if (i % 3 === 0) scrollToBottom()
      if (i >= answer.length) {
        clearInterval(streamTimer)
        streamTimer = null
        isStreaming.value = false
        if (hit) activeSessionId.value = hit.id
        scrollToBottom()
      }
    }, 16)
  }, 700)
}

function onEnter(e) {
  // Enter 发送，Shift+Enter 换行（input 无换行需求，直接发送）
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendQuestion()
  }
}

// ---------- 历史会话 ----------
function loadSession(id) {
  const qa = qaList.find((x) => x.id === id)
  if (!qa || isThinking.value || isStreaming.value) return
  clearTimeout(thinkTimer)
  clearInterval(streamTimer)
  isThinking.value = false
  isStreaming.value = false
  messages.value = [
    { role: 'user', text: qa.question },
    { role: 'ai', text: qa.answer },
  ]
  activeSessionId.value = id
  showHistoryMobile.value = false
}

function newChat() {
  clearTimeout(thinkTimer)
  clearInterval(streamTimer)
  isThinking.value = false
  isStreaming.value = false
  messages.value = [{ ...welcomeMessage }]
  activeSessionId.value = null
  userInput.value = ''
  showHistoryMobile.value = false
}

onUnmounted(() => {
  clearTimeout(thinkTimer)
  clearInterval(streamTimer)
})

// ---------- 图标 ----------
const capIcons = {
  book: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 5.5 C10 4 7 3.5 4 4 V18 C7 17.5 10 18 12 19.5 C14 18 17 17.5 20 18 V4 C17 3.5 14 4 12 5.5 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 5.5 V19.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  scale: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 4 V20 M7 20 H17 M12 4 L7 8 H17 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 8 L3.5 14 A3.2 3.2 0 0 0 10.5 14 Z M17 8 L13.5 14 A3.2 3.2 0 0 0 20.5 14 Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  case: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 9 H17 M7 13 H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="17" cy="16.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M20 4 C10 4 4 9 4 16 C4 18 5.5 20 7.5 20 C15 20 20 14 20 4 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 16.5 C10 13 13.5 10 17.5 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
}

const sendIcon =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12 L20 4 L14 20 L11 14 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'

const aiAvatarIcon =
  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M20 4 C10 4 4 9 4 16 C4 18 5.5 20 7.5 20 C15 20 20 14 20 4 Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.5 16.5 C10 13 13.5 10 17.5 8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'

const historyIcon =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5 V12 L15 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const plusIcon =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5 V19 M5 12 H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'

const isWelcome = computed(
  () => messages.value.length === 1 && messages.value[0].text === welcomeMessage.text
)
</script>

<template>
  <div class="ai-page">
    <!-- ========== Banner ========== -->
    <section class="page-banner">
      <div class="banner-bg" aria-hidden="true">
        <div class="ornament ornament-top-left">
          <svg viewBox="0 0 200 200" width="180" height="180">
            <path d="M0 0 C 60 20, 80 80, 40 140 C 20 160, 0 180, 0 180 Z" fill="#c9a961" opacity="0.12" />
            <path d="M0 0 C 100 30, 130 100, 70 180 C 50 190, 30 200, 10 200 C 50 160, 60 100, 20 50 C 10 30, 0 10, 0 0 Z" fill="#5a9b6e" opacity="0.15" />
          </svg>
        </div>
        <div class="ornament ornament-bottom-right">
          <svg viewBox="0 0 200 200" width="200" height="200">
            <path d="M200 200 C 140 180, 120 120, 160 60 C 180 40, 200 20, 200 20 Z" fill="#c9a961" opacity="0.1" />
            <path d="M200 200 C 100 170, 70 100, 130 20 C 150 10, 170 0, 190 0 C 150 40, 140 100, 180 150 C 190 170, 200 190, 200 200 Z" fill="#5a9b6e" opacity="0.12" />
          </svg>
        </div>
      </div>

      <div class="banner-content">
        <nav class="breadcrumb">
          <router-link to="/" class="breadcrumb-link">首页</router-link>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">绿法AI</span>
        </nav>
        <div class="banner-badge">
          <span class="banner-badge-dot" aria-hidden="true"></span>
          AI 智能普法助手 · 演示版
        </div>
        <h1 class="banner-title">{{ aiProfile.name }}</h1>
        <p class="banner-en">{{ aiProfile.enName }}</p>
        <div class="banner-divider">
          <span class="divider-line"></span>
          <span class="divider-dot"></span>
          <span class="divider-line"></span>
        </div>
        <p class="banner-sub">{{ aiProfile.slogan }}</p>
      </div>
    </section>

    <div class="container">
      <!-- ========== 主题介绍 ========== -->
      <section class="ai-intro">
        <p class="intro-text">{{ aiProfile.intro }}</p>
        <div class="cap-grid">
          <div v-for="(cap, i) in aiCapabilities" :key="i" class="cap-card">
            <div class="cap-icon" v-html="capIcons[cap.icon]" />
            <h3 class="cap-title">{{ cap.title }}</h3>
            <p class="cap-desc">{{ cap.desc }}</p>
          </div>
        </div>
      </section>

      <!-- ========== AI 对话区 ========== -->
      <section class="ai-chat-section">
        <div class="chat-shell">
          <!-- 移动端历史按钮 -->
          <button class="history-toggle" @click="showHistoryMobile = true">
            <span v-html="historyIcon" />
            问答历史
          </button>

          <!-- 历史侧栏（桌面常驻 / 移动抽屉） -->
          <Transition name="drawer-fade">
            <div v-if="showHistoryMobile" class="history-drawer-mask" @click.self="showHistoryMobile = false" />
          </Transition>
          <aside class="chat-history" :class="{ 'is-open': showHistoryMobile }">
            <div class="history-head">
              <span class="history-title">
                <span v-html="historyIcon" />
                问答历史
              </span>
              <button class="history-close-mobile" @click="showHistoryMobile = false" aria-label="关闭历史">×</button>
            </div>
            <button class="new-chat-btn" @click="newChat">
              <span v-html="plusIcon" />
              发起新对话
            </button>
            <div class="history-list">
              <button
                v-for="s in historySessions"
                :key="s.id"
                class="history-item"
                :class="{ active: activeSessionId === s.id }"
                @click="loadSession(s.id)"
              >
                <span class="history-item-category">{{ s.category }}</span>
                <span class="history-item-title">{{ s.title }}</span>
              </button>
            </div>
            <p class="history-foot">共 {{ historySessions.length }} 组示例问答</p>
          </aside>

          <!-- 对话主区 -->
          <div class="chat-main">
            <header class="chat-header">
              <div class="chat-header-id">
                <span class="chat-avatar chat-avatar--ai chat-avatar--head" v-html="aiAvatarIcon" />
                <div class="chat-header-text">
                  <strong>{{ aiProfile.name }}</strong>
                  <span class="chat-status">
                    <i class="status-dot" aria-hidden="true"></i>在线 · 生态环境法典知识库
                  </span>
                </div>
              </div>
              <button class="chat-clear" @click="newChat" title="发起新对话">
                <span v-html="plusIcon" />
                <span class="chat-clear-txt">新对话</span>
              </button>
            </header>

            <!-- 消息流 -->
            <div ref="chatBody" class="chat-body">
              <!-- 欢迎屏：推荐问题 -->
              <div v-if="isWelcome" class="welcome-panel">
                <div class="welcome-emoji" aria-hidden="true">⚖️</div>
                <p class="welcome-hint">您可以试着问我：</p>
                <div class="suggest-chips">
                  <button
                    v-for="qa in qaList"
                    :key="qa.id"
                    class="suggest-chip"
                    @click="sendQuestion(qa.question)"
                  >
                    {{ qa.shortTitle }}
                  </button>
                </div>
              </div>

              <!-- 消息气泡 -->
              <div
                v-for="(msg, i) in messages"
                :key="i"
                class="msg-row"
                :class="msg.role === 'user' ? 'msg-row--user' : 'msg-row--ai'"
              >
                <span v-if="msg.role === 'ai'" class="chat-avatar chat-avatar--ai" v-html="aiAvatarIcon" />
                <div class="msg-bubble" :class="msg.role === 'user' ? 'msg-bubble--user' : 'msg-bubble--ai'">
                  <span class="msg-text">{{ msg.text }}</span>
                </div>
                <span v-if="msg.role === 'user'" class="chat-avatar chat-avatar--user" aria-label="用户">我</span>
              </div>

              <!-- “正在输入”指示 -->
              <div v-if="isThinking" class="msg-row msg-row--ai">
                <span class="chat-avatar chat-avatar--ai" v-html="aiAvatarIcon" />
                <div class="msg-bubble msg-bubble--ai typing-bubble">
                  <span class="typing-dot" /><span class="typing-dot" /><span class="typing-dot" />
                </div>
              </div>
            </div>

            <!-- 输入区 -->
            <div class="chat-input-area">
              <div class="chat-input-box" :class="{ 'is-disabled': isThinking || isStreaming }">
                <input
                  v-model="userInput"
                  type="text"
                  class="chat-input"
                  :placeholder="isStreaming ? '绿法AI 正在回复中…' : '请输入您想了解的生态法律问题…'"
                  :disabled="isThinking || isStreaming"
                  @keydown="onEnter"
                />
                <button
                  class="send-btn"
                  :disabled="isThinking || isStreaming || !userInput.trim()"
                  @click="sendQuestion()"
                  aria-label="发送"
                  v-html="sendIcon"
                />
              </div>
              <p class="chat-input-tip">Enter 发送 · 内容为模拟演示，仅供普法参考</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ========== 说明文字 ========== -->
      <section class="ai-notes">
        <div v-for="(note, i) in aiNotes" :key="i" class="note-card">
          <span class="note-tag">{{ note.title }}</span>
          <p class="note-text">{{ note.text }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.ai-page {
  width: 100%;
  padding-top: $navbar-height;
  background-color: $color-bg;

  @include mixins.mobile-only {
    padding-top: $navbar-height-mobile;
  }
}

// ========== Banner ==========
.page-banner {
  position: relative;
  padding: $spacing-2xl 0;
  color: $color-text-on-dark;
  text-align: center;
}

.banner-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 55%, $color-primary-light 100%);

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, $color-gold 30%, $color-gold 70%, transparent);
    opacity: 0.8;
  }

  .ornament {
    position: absolute;
    pointer-events: none;
    &.ornament-top-left { top: 0; left: 0; }
    &.ornament-bottom-right { bottom: 0; right: 0; transform: rotate(180deg); }
  }
}

.banner-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 $spacing-lg;
}

.breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: $font-size-sm;
  margin-bottom: $spacing-lg;
  opacity: 0.85;
}

.breadcrumb-link {
  color: $color-text-on-dark;
  transition: color $transition-fast;
  &:hover { color: $color-gold; }
}

.breadcrumb-sep { opacity: 0.5; }
.breadcrumb-current { color: $color-gold; }

.banner-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 16px;
  border: 1px solid rgba(201, 169, 97, 0.55);
  border-radius: 999px;
  font-size: $font-size-xs;
  letter-spacing: 2px;
  color: $color-gold;
  margin-bottom: $spacing-md;
}

.banner-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: $color-accent;
  animation: pulse-dot 1.8s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(90, 155, 110, 0.5); }
  50% { opacity: 0.6; box-shadow: 0 0 0 5px rgba(90, 155, 110, 0); }
}

.banner-title {
  font-size: $font-size-3xl;
  font-family: $font-serif;
  letter-spacing: 8px;
  text-indent: 8px;

  @include mixins.mobile-only {
    font-size: $font-size-2xl;
    letter-spacing: 5px;
    text-indent: 5px;
  }
}

.banner-en {
  font-size: $font-size-sm;
  letter-spacing: 5px;
  opacity: 0.55;
  margin-top: $spacing-sm;
}

.banner-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  margin: $spacing-lg auto;
}

.divider-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: $color-gold;
}

.divider-line {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, $color-gold, transparent);
}

.banner-sub {
  font-size: $font-size-base;
  letter-spacing: 3px;
  opacity: 0.85;
}

// ========== 通用容器 ==========
.container {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 $spacing-lg;
}

// ========== 主题介绍 ==========
.ai-intro {
  padding: 48px 0 24px;
  text-align: center;
}

.intro-text {
  max-width: 820px;
  margin: 0 auto $spacing-xl;
  font-size: $font-size-base;
  line-height: 2;
  color: $color-text-regular;
}

.cap-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: $spacing-lg;

  @media (max-width: 1023px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
    max-width: 420px;
    margin: 0 auto;
  }
}

.cap-card {
  background: $color-bg-white;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $spacing-lg $spacing-md;
  text-align: center;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-md;
    border-color: rgba(201, 169, 97, 0.5);

    .cap-icon {
      background: $color-primary;
      color: $color-text-on-dark;
      border-color: $color-primary;
    }
  }
}

.cap-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(201, 169, 97, 0.1);
  border: 1px solid rgba(201, 169, 97, 0.35);
  color: $color-gold-dark;
  margin-bottom: $spacing-md;
  transition: all $transition-base;
}

.cap-title {
  font-size: $font-size-base;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 2px;
  margin-bottom: $spacing-sm;
}

.cap-desc {
  font-size: $font-size-xs;
  color: $color-text-light;
  line-height: 1.8;
}

// ========== 对话区 ==========
.ai-chat-section {
  padding: 24px 0 48px;
}

.chat-shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  background: $color-bg-white;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  box-shadow: $shadow-md;
  overflow: hidden;
  min-height: 620px;

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
  }
}

// ---- 移动端历史抽屉触发按钮 ----
.history-toggle {
  display: none;

  @include mixins.mobile-only {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    align-self: flex-start;
    margin: $spacing-md 0 0 $spacing-md;
    padding: 8px 16px;
    background: $color-bg;
    border: 1px solid $color-border;
    border-radius: 999px;
    font-size: $font-size-sm;
    color: $color-primary-dark;
  }
}

// ---- 历史侧栏 ----
.chat-history {
  background: $color-bg-alt;
  border-right: 1px solid $color-border-light;
  display: flex;
  flex-direction: column;
  padding: $spacing-lg $spacing-md;
  gap: $spacing-md;

  @include mixins.mobile-only {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 280px;
    z-index: 1100;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    box-shadow: $shadow-lg;

    &.is-open { transform: translateX(0); }
  }
}

.history-drawer-mask {
  position: fixed;
  inset: 0;
  background: rgba(18, 36, 25, 0.45);
  z-index: 1090;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity $transition-base;
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

.history-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.history-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: $font-size-sm;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 2px;
}

.history-close-mobile {
  display: none;

  @include mixins.mobile-only {
    display: inline-flex;
    width: 28px;
    height: 28px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 18px;
    color: $color-text-light;
    background: $color-bg-white;
    border: 1px solid $color-border;
  }
}

.new-chat-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 10px 0;
  background: $color-primary;
  color: $color-text-on-dark;
  border-radius: $radius-md;
  font-size: $font-size-sm;
  letter-spacing: 2px;
  transition: background $transition-base;

  &:hover { background: $color-primary-dark; }
}

.history-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.history-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border-radius: $radius-md;
  border: 1px solid transparent;
  background: transparent;
  transition: all $transition-fast;

  &:hover {
    background: $color-bg-white;
    border-color: $color-border;
  }

  &.active {
    background: $color-bg-white;
    border-color: rgba(201, 169, 97, 0.6);
    box-shadow: $shadow-sm;

    .history-item-category { color: $color-gold-dark; }
  }
}

.history-item-category {
  font-size: $font-size-xs;
  color: $color-primary;
  letter-spacing: 1px;
}

.history-item-title {
  font-size: $font-size-sm;
  color: $color-text-regular;
  line-height: 1.5;
  @include mixins.text-ellipsis-multi(2);
}

.history-foot {
  font-size: $font-size-xs;
  color: $color-text-light;
  text-align: center;
  padding-top: $spacing-sm;
  border-top: 1px dashed $color-border;
}

// ---- 对话主区 ----
.chat-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-md $spacing-lg;
  border-bottom: 1px solid $color-border-light;
  background: $color-bg-white;
}

.chat-header-id {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.chat-avatar--head {
  width: 40px;
  height: 40px;

  @include mixins.mobile-only {
    width: 36px;
    height: 36px;
  }
}

.chat-header-text {
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-size: $font-size-base;
    font-family: $font-serif;
    color: $color-primary-dark;
    letter-spacing: 2px;
  }
}

.chat-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: $font-size-xs;
  color: $color-text-light;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: $color-accent;
}

.chat-clear {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border: 1px solid $color-border;
  border-radius: 999px;
  font-size: $font-size-xs;
  color: $color-primary-dark;
  background: $color-bg;
  transition: all $transition-fast;

  &:hover {
    border-color: $color-gold;
    color: $color-gold-dark;
  }
}

// ---- 消息流 ----
.chat-body {
  flex: 1;
  overflow-y: auto;
  padding: $spacing-lg;
  background:
    radial-gradient(circle at 15% 20%, rgba(90, 155, 110, 0.05), transparent 40%),
    radial-gradient(circle at 85% 80%, rgba(201, 169, 97, 0.05), transparent 40%),
    $color-bg;
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
  min-height: 420px;
  max-height: 540px;
}

// 欢迎屏
.welcome-panel {
  margin: auto;
  text-align: center;
  padding: $spacing-lg 0;
}

.welcome-emoji {
  font-size: 44px;
  margin-bottom: $spacing-md;
}

.welcome-hint {
  font-size: $font-size-sm;
  color: $color-text-light;
  letter-spacing: 1px;
  margin-bottom: $spacing-md;
}

.suggest-chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: $spacing-sm;
  max-width: 640px;
  margin: 0 auto;
}

.suggest-chip {
  padding: 10px 20px;
  background: $color-bg-white;
  border: 1px solid $color-border;
  border-radius: 999px;
  font-size: $font-size-sm;
  color: $color-primary-dark;
  letter-spacing: 1px;
  transition: all $transition-base;

  &:hover {
    border-color: $color-gold;
    background: rgba(201, 169, 97, 0.08);
    transform: translateY(-2px);
    box-shadow: $shadow-sm;
  }
}

// 消息行
.msg-row {
  display: flex;
  align-items: flex-start;
  gap: $spacing-sm;

  // 用户行 DOM 顺序为「气泡→头像」，用 row + 靠右对齐，头像即在最右侧
  &--user {
    justify-content: flex-end;
  }
}

.chat-avatar {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &--ai {
    background: linear-gradient(135deg, $color-primary, $color-primary-dark);
    color: $color-gold;
    border: 1px solid rgba(201, 169, 97, 0.5);
  }

  &--user {
    background: $color-gold;
    color: #fff;
    font-size: $font-size-sm;
    font-family: $font-serif;
  }
}

.msg-bubble {
  max-width: 78%;
  padding: 12px 18px;
  border-radius: $radius-lg;
  font-size: $font-size-sm;
  line-height: 1.9;

  @include mixins.mobile-only {
    max-width: 85%;
  }

  &--ai {
    background: $color-bg-white;
    border: 1px solid $color-border-light;
    border-top-left-radius: $radius-sm;
    color: $color-text-regular;
    box-shadow: $shadow-sm;
  }

  &--user {
    background: linear-gradient(135deg, $color-primary, $color-primary-dark);
    border-top-right-radius: $radius-sm;
    color: $color-text-on-dark;
  }
}

.msg-text {
  white-space: pre-wrap;
  word-break: break-word;
}

// 正在输入
.typing-bubble {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 14px 18px;
}

.typing-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: $color-primary-light;
  animation: typing-bounce 1.2s infinite ease-in-out;

  &:nth-child(2) { animation-delay: 0.15s; }
  &:nth-child(3) { animation-delay: 0.3s; }
}

@keyframes typing-bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-5px); opacity: 1; }
}

// ---- 输入区 ----
.chat-input-area {
  padding: $spacing-md $spacing-lg $spacing-md;
  border-top: 1px solid $color-border-light;
  background: $color-bg-white;
}

.chat-input-box {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: 6px 6px 6px 18px;
  border: 1.5px solid $color-border;
  border-radius: 999px;
  background: $color-bg-white;
  transition: border-color $transition-base, box-shadow $transition-base;

  &:focus-within {
    border-color: $color-primary;
    box-shadow: 0 0 0 3px rgba(45, 90, 61, 0.08);
  }

  &.is-disabled {
    opacity: 0.75;
  }
}

.chat-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: $font-size-sm;
  color: $color-text;
  min-width: 0;
  height: 38px;

  &::placeholder { color: $color-text-light; }
  &:disabled { cursor: not-allowed; }
}

.send-btn {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, $color-gold, $color-gold-dark);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all $transition-base;

  &:hover:not(:disabled) {
    transform: scale(1.06);
    box-shadow: $shadow-md;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
}

.chat-input-tip {
  text-align: center;
  font-size: $font-size-xs;
  color: $color-text-light;
  margin-top: $spacing-sm;
}

// ========== 说明区 ==========
.ai-notes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $spacing-lg;
  padding: 0 0 48px;

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
  }
}

.note-card {
  background: $color-bg-white;
  border: 1px dashed $color-border;
  border-radius: $radius-md;
  padding: $spacing-md $spacing-lg;
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.note-tag {
  align-self: flex-start;
  padding: 3px 12px;
  background: rgba(45, 90, 61, 0.08);
  border-radius: 999px;
  font-size: $font-size-xs;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 2px;
}

.note-text {
  font-size: $font-size-xs;
  color: $color-text-light;
  line-height: 1.8;
}
</style>
