<script setup lang="ts">
    import { useColorMode } from '@vueuse/core'
    
    const mode = useColorMode({
        selector: 'html',
        attribute: 'data-theme',
        initialValue: 'dark',
        storageKey: 'theme',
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
    class="inline-flex items-center gap-2 rounded-lg px-3 py-2 
           bg-[var(--card)] text-[var(--fg)] hover:bg-[var(--muted)] transition cursor-pointer"
    aria-label="Toggle color theme"
  >
    <span v-if="isDark">
        <Icon name="ri:sun-fill" class="w-5 h-5 text-yellow-500" />
    </span>
    <span v-else>
        <Icon name="ri:moon-fill" class="w-5 h-5 text-zinc-800" />
    </span>
  </button>
</template>
