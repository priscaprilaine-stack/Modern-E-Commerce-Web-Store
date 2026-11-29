<template>
  <div class="toast-stack" role="status" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="toast in toasts" :key="toast.id" class="toast" :class="`toast--${toast.type}`">
        <component :is="icons[toast.type]" :size="20" class="toast__icon" />
        <div class="toast__text">
          <p class="toast__title">{{ toast.title }}</p>
          <p v-if="toast.message" class="toast__message">{{ toast.message }}</p>
        </div>
        <button class="toast__close" aria-label="Fermer" @click="dismiss(toast.id)">
          <X :size="16" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { AlertTriangle, CircleCheck, Info, OctagonAlert, X } from 'lucide-vue-next'

const { toasts, dismiss } = useToast()

const icons = {
  success: CircleCheck,
  error: OctagonAlert,
  warning: AlertTriangle,
  info: Info,
}
</script>

<style scoped>
.toast-stack {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 100;
  display: grid;
  gap: 12px;
  width: min(360px, calc(100vw - 32px));
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: var(--color-ink);
  color: #fff;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  animation: toast-in 0.5s var(--ease-out) both;
}

.toast--success .toast__icon {
  color: #4ade80;
}

.toast--error .toast__icon {
  color: #f87171;
}

.toast--warning .toast__icon {
  color: #fbbf24;
}

.toast--info .toast__icon {
  color: #60a5fa;
}

.toast__icon {
  flex-shrink: 0;
  margin-top: 2px;
}

.toast__text {
  flex: 1;
  min-width: 0;
}

.toast__title {
  font-size: 14px;
  font-weight: 500;
}

.toast__message {
  margin-top: 4px;
  font-size: 13px;
  color: #d4d4d8;
  overflow-wrap: anywhere;
}

.toast__close {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #a1a1aa;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.toast__close:hover {
  background: rgb(255 255 255 / 0.1);
  color: #fff;
}

.toast-enter-active {
  animation: toast-in 0.5s var(--ease-out) both;
}

.toast-leave-active {
  animation: toast-out 0.3s ease both;
}
</style>
