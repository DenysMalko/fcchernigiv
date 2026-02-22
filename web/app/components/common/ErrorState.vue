<script setup lang="ts">
import { useAttrs } from 'vue'

type Props = {
    title?: string
    message?: string
    details?: string
    retryLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
    title: 'От халепа! Щось пiшло не так як хотiлося :(',
    message: 'Спробуйте ще раз.',
    retryLabel: 'Повторити',
})

const emit = defineEmits<{
    (e: 'retry'): void
}>()

const attrs = useAttrs()
const isDev = import.meta.dev

function onRetry() {
    emit('retry')

    // Fallback retry for views that don't provide a handler.
    if (!('onRetry' in attrs) && import.meta.client) {
        window.location.reload()
    }
}
</script>

<template>
    <div class="bg-[var(--skeleton)] p-4">
        <div class="flex items-start gap-3">
            <div class="text-2xl">⚠️</div>

            <div class="flex-1">
                <p class="text-base font-semibold text-black">{{ title }}</p>
                <p class="mt-1 text-sm text-gray-800">{{ message }}</p>

                <div class="mt-3 flex gap-2">
                    <button class="bg-black text-[var(--btn-color)] px-3 py-1.5 text-sm" @click="onRetry">
                        {{ retryLabel }}
                    </button>
                </div>

                <div v-if="details && isDev" class="mt-3 overflow-auto bg-gray-300 p-3 text-xs text-gray-700"><code>{{ details
                }}</code></div>
            </div>
        </div>
    </div>
</template>
