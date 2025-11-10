<script setup lang="ts">
import { useColorMode } from '@vueuse/core'

const mode = useColorMode({
  selector: 'html',          // куда ставим атрибут
  attribute: 'data-theme',   // сам атрибут
  initialValue: 'dark',     // старт, если нет сохранённого
  storageKey: 'theme',       // localStorage ключ
  // Маппинг режимов, можно добавить 'auto' при желании:
  modes: { light: 'light', dark: 'dark' },
})

const isDark = computed(() => mode.value === 'dark')
function toggle() {
  mode.value = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <button
    type="button"
    @click="toggle"
    class="inline-flex items-center gap-2 rounded-lg px-3 py-2 border border-[var(--border)]
           bg-[var(--card)] text-[var(--fg)] hover:bg-[var(--muted)] transition"
    aria-label="Toggle color theme"
  >
    <span v-if="isDark">🌙 Dark</span>
    <span v-else>☀️ Light</span>
  </button>
</template>
