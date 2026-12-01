<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import {
  fetchMessages,
  createMessage,
  getApiBaseUrl,
  type Message,
} from '@/services/messagesApi'

const messages = ref<Message[]>([])
const isLoading = ref(true)
const isSubmitting = ref(false)
const errorMessage = ref<string | null>(null)
const submitSuccess = ref(false)
const submitError = ref<string | null>(null)

const author = ref('')
const messageText = ref('')
const maxChars = 500

const currentPage = ref(0)
const totalPages = ref(1)
const totalMessages = ref(0)
const pageSize = 10

const apiBaseUrl = computed(() => getApiBaseUrl())
const charsRemaining = computed(() => maxChars - messageText.value.length)
const isFormValid = computed(() => {
  return (
    author.value.trim().length > 0 &&
    messageText.value.trim().length > 0 &&
    charsRemaining.value >= 0 &&
    !isSubmitting.value
  )
})

async function loadMessages(page = 0) {
  isLoading.value = true
  errorMessage.value = null

  try {
    const result = await fetchMessages(page, pageSize)
    messages.value = result.messages
    currentPage.value = result.pageNumber
    totalPages.value = result.totalPages
    totalMessages.value = result.totalSize
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error connecting to backend'
    errorMessage.value = msg
  } finally {
    isLoading.value = false
  }
}

async function handleSubmit() {
  if (!isFormValid.value) return

  isSubmitting.value = true
  submitSuccess.value = false
  submitError.value = null

  try {
    const created = await createMessage({
      author: author.value.trim(),
      message: messageText.value.trim(),
    })

    // Reset message text but keep author name for convenience
    messageText.value = ''
    submitSuccess.value = true

    // Prepend or reload
    messages.value.unshift(created)
    totalMessages.value += 1

    setTimeout(() => {
      submitSuccess.value = false
    }, 4000)
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to post message'
    submitError.value = msg
  } finally {
    isSubmitting.value = false
  }
}

function getInitials(name: string): string {
  const trimmed = name?.trim() || ''
  if (!trimmed) return '?'
  const parts = trimmed.split(/\s+/).filter(Boolean)
  const first = parts[0] ?? ''
  if (parts.length === 1) return first.slice(0, 2).toUpperCase()
  const last = parts[parts.length - 1] ?? ''
  const initials = `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase()
  return initials || '?'
}

function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString)
    if (isNaN(date.getTime())) return isoString
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return isoString
  }
}

onMounted(() => {
  loadMessages(0)
})
</script>

<template>
  <div class="messages-view">
    <!-- Header -->
    <header class="view-header">
      <div class="endpoint-indicator">
        <span class="live-pulse"></span>
        <span class="endpoint-text">API: <code>{{ apiBaseUrl }}</code></span>
      </div>
      <h1 class="section-title">Message Board</h1>
      <p class="section-subtitle">
        Leave a message for me or other visitors! Posts are persisted via the Micronaut backend and
        PostgreSQL database.
      </p>
    </header>

    <!-- Post Form Card -->
    <div class="post-card">
      <div class="card-title-row">
        <h2 class="post-card-title">Leave a Message</h2>
        <span
          class="char-counter"
          :class="{ 'char-warning': charsRemaining < 20, 'char-exceeded': charsRemaining < 0 }"
        >
          {{ charsRemaining }} chars remaining
        </span>
      </div>

      <form
        class="post-form"
        @submit.prevent="handleSubmit"
      >
        <div class="form-group">
          <label
            for="author"
            class="form-label"
          >Your Name or Handle</label>
          <input
            id="author"
            v-model="author"
            type="text"
            maxlength="60"
            placeholder="e.g. Alex Parker, @dev_alex"
            class="form-input"
            required
            :disabled="isSubmitting"
          />
        </div>

        <div class="form-group">
          <label
            for="message"
            class="form-label"
          >Message</label>
          <textarea
            id="message"
            v-model="messageText"
            rows="3"
            maxlength="500"
            placeholder="Share some feedback, say hello, or ask a question..."
            class="form-textarea"
            required
            :disabled="isSubmitting"
          ></textarea>
        </div>

        <div
          v-if="submitSuccess"
          class="alert alert-success"
        >
          ✓ Message posted to the board!
        </div>

        <div
          v-if="submitError"
          class="alert alert-error"
        >
          ✕ {{ submitError }}
        </div>

        <div class="form-actions">
          <button
            type="submit"
            class="btn btn-primary"
            :disabled="!isFormValid"
          >
            <span
              v-if="isSubmitting"
              class="spinner"
            ></span>
            <span>{{ isSubmitting ? 'Posting...' : 'Post Message' }}</span>
          </button>
        </div>
      </form>
    </div>

    <!-- Messages Feed -->
    <section class="feed-section">
      <div class="feed-header">
        <h2 class="feed-title">
          Messages
          <span
            v-if="!isLoading && !errorMessage"
            class="count-badge"
          >{{ totalMessages }}</span>
        </h2>
        <button
          class="btn-refresh"
          :disabled="isLoading"
          title="Refresh messages"
          @click="loadMessages(currentPage)"
        >
          <span :class="{ 'is-spinning': isLoading }">↻</span> Refresh
        </button>
      </div>

      <!-- Loading State -->
      <div
        v-if="isLoading"
        class="skeleton-feed"
      >
        <div
          v-for="n in 3"
          :key="n"
          class="skeleton-card"
        >
          <div class="skeleton-avatar"></div>
          <div class="skeleton-content">
            <div class="skeleton-line short"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line medium"></div>
          </div>
        </div>
      </div>

      <!-- Error / Offline State -->
      <div
        v-else-if="errorMessage"
        class="error-banner"
      >
        <div class="error-icon">⚠️</div>
        <div class="error-details">
          <h3>Backend Connection Issue</h3>
          <p class="error-summary">{{ errorMessage }}</p>
          <p class="error-hint">
            Sorry! You caught us at a bad time apparently... Who made this piece of junk... Oh wait, that's me.
          </p>
          <button
            class="btn btn-secondary retry-btn"
            @click="loadMessages(0)"
          >
            ↻ Retry Connection
          </button>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-else-if="messages.length === 0"
        class="empty-state"
      >
        <div class="empty-icon">💬</div>
        <h3>No messages yet</h3>
        <p>Be the first to leave a message on the board above!</p>
      </div>

      <!-- Messages List -->
      <div
        v-else
        class="message-list"
      >
        <div
          v-for="item in messages"
          :key="item.id"
          class="message-card"
        >
          <div class="message-card-top">
            <div class="author-group">
              <div class="avatar">{{ getInitials(item.author) }}</div>
              <div>
                <h3 class="author-name">{{ item.author }}</h3>
                <time class="message-date">{{ formatDate(item.timestamp) }}</time>
              </div>
            </div>
            <span
              v-if="item.likeCount !== undefined"
              class="like-badge"
            >
              ❤️ {{ item.likeCount }}
            </span>
          </div>

          <p class="message-body">{{ item.message }}</p>
        </div>

        <!-- Pagination Controls -->
        <div
          v-if="totalPages > 1"
          class="pagination-bar"
        >
          <button
            class="btn btn-secondary pagination-btn"
            :disabled="currentPage <= 0 || isLoading"
            @click="loadMessages(currentPage - 1)"
          >
            ← Previous
          </button>
          <span class="pagination-info">Page {{ currentPage + 1 }} of {{ totalPages }}</span>
          <button
            class="btn btn-secondary pagination-btn"
            :disabled="currentPage >= totalPages - 1 || isLoading"
            @click="loadMessages(currentPage + 1)"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.messages-view {
  max-width: 820px;
  margin: 0 auto;
  padding: 1.5rem 1rem 4rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

/* Header */
.view-header {
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.endpoint-indicator {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--color-text);
  opacity: 0.8;
  margin-bottom: 0.25rem;
}

.endpoint-text code {
  background: var(--color-background-mute, rgba(0, 0, 0, 0.05));
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  border: 1px solid var(--color-border);
  color: hsla(160, 100%, 37%, 1);
  font-size: 0.8rem;
}

.live-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: hsla(160, 100%, 37%, 1);
  box-shadow: 0 0 0 2px hsla(160, 100%, 37%, 0.25);
}

.section-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--color-heading);
  letter-spacing: -0.02em;
  margin: 0;
}

.section-subtitle {
  color: var(--color-text);
  font-size: 1.05rem;
  line-height: 1.55;
  opacity: 0.85;
  margin: 0;
}

/* Post Card Form */
.post-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 1.5rem 1.75rem;
}

.card-title-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.post-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.char-counter {
  font-size: 0.8rem;
  color: var(--color-text);
  opacity: 0.65;
}

.char-warning {
  color: #f59e0b;
  opacity: 1;
}

.char-exceeded {
  color: #ef4444;
  opacity: 1;
  font-weight: 600;
}

.post-form {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-heading);
}

.form-input,
.form-textarea {
  width: 100%;
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 0.65rem 0.85rem;
  font-family: inherit;
  font-size: 0.95rem;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: hsla(160, 100%, 37%, 1);
  box-shadow: 0 0 0 3px hsla(160, 100%, 37%, 0.15);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.3rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none !important;
}

.btn-primary {
  background: hsla(160, 100%, 37%, 1);
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: hsla(160, 100%, 32%, 1);
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border-color: var(--color-border);
  color: var(--color-text);
}

.btn-secondary:hover:not(:disabled) {
  border-color: hsla(160, 100%, 37%, 0.5);
  color: hsla(160, 100%, 37%, 1);
}

.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.alert {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
}

.alert-success {
  background: hsla(160, 100%, 37%, 0.1);
  border: 1px solid hsla(160, 100%, 37%, 0.4);
  color: hsla(160, 100%, 37%, 1);
}

.alert-error {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #ef4444;
}

/* Feed Section */
.feed-section {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.feed-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.feed-title {
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--color-heading);
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0;
}

.count-badge {
  font-size: 0.8rem;
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
  background: var(--color-background-mute, rgba(0, 0, 0, 0.05));
  border: 1px solid var(--color-border);
  color: var(--color-text);
}

.btn-refresh {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text);
  border-radius: 6px;
  padding: 0.35rem 0.8rem;
  font-size: 0.85rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.2s;
}

.btn-refresh:hover:not(:disabled) {
  border-color: hsla(160, 100%, 37%, 0.5);
  color: hsla(160, 100%, 37%, 1);
}

.is-spinning {
  display: inline-block;
  animation: spin 0.8s linear infinite;
}

/* Messages List */
.message-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.message-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.25rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition:
    transform 0.2s,
    border-color 0.2s;
}

.message-card:hover {
  transform: translateY(-1px);
  border-color: hsla(160, 100%, 37%, 0.3);
}

.message-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.author-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: hsla(160, 100%, 37%, 0.15);
  border: 1px solid hsla(160, 100%, 37%, 0.35);
  color: hsla(160, 100%, 37%, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.author-name {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.message-date {
  font-size: 0.78rem;
  color: var(--color-text);
  opacity: 0.65;
}

.like-badge {
  font-size: 0.8rem;
  color: var(--color-text);
  opacity: 0.8;
  background: var(--color-background-mute, rgba(0, 0, 0, 0.04));
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
}

.message-body {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--color-text);
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

/* Pagination Bar */
.pagination-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
}

.pagination-info {
  font-size: 0.88rem;
  color: var(--color-text);
  opacity: 0.75;
}

/* Skeleton Loading */
.skeleton-feed {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skeleton-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.25rem;
  display: flex;
  gap: 0.85rem;
}

.skeleton-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-border);
  opacity: 0.4;
}

.skeleton-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeleton-line {
  height: 14px;
  background: var(--color-border);
  border-radius: 4px;
  opacity: 0.35;
}

.skeleton-line.short {
  width: 30%;
}

.skeleton-line.medium {
  width: 70%;
}

/* Error Banner */
.error-banner {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-left: 4px solid #f59e0b;
  border-radius: 10px;
  padding: 1.5rem;
  display: flex;
  gap: 1.25rem;
}

.error-icon {
  font-size: 1.8rem;
  line-height: 1;
}

.error-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.error-details h3 {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.error-summary {
  font-size: 0.9rem;
  color: #ef4444;
  margin: 0;
  font-family: monospace;
}

.error-hint {
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--color-text);
  opacity: 0.85;
  margin: 0;
}

.error-hint code {
  background: var(--color-background-mute, rgba(0, 0, 0, 0.05));
  padding: 0.15rem 0.35rem;
  border-radius: 4px;
  border: 1px solid var(--color-border);
}

.retry-btn {
  align-self: flex-start;
  margin-top: 0.5rem;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px dashed var(--color-border);
  border-radius: 10px;
}

.empty-icon {
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
}

.empty-state h3 {
  font-size: 1.2rem;
  color: var(--color-heading);
  margin: 0 0 0.35rem;
}

.empty-state p {
  color: var(--color-text);
  opacity: 0.75;
  margin: 0;
}
</style>
