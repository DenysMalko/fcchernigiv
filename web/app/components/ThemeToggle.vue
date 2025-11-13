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
    <ClientOnly>
        <button
            type="button"
            @click="toggle"
            class="inline-flex items-center gap-2 pr-0 pl-3 sm:px-3 py-2 text-[var(--fg)] transition cursor-pointer"
            aria-label="Toggle color theme"
        >
            <span class="inline-flex" v-if="isDark">
                <Icon name="ri:sun-fill" class="w-6 h-6 text-yellow-500" />
            </span>
            <span class="inline-flex" v-else>
                <Icon name="ri:moon-fill" class="w-6 h-6 text-zinc-800" />
            </span>
        </button>
    </ClientOnly>
  
</template>
