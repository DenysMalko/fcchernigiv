<script setup lang="ts">
withDefaults(
    defineProps<{
        title?: string | null
        tag?: 'h1' | 'h2' | 'h3'
        wrapperClass?: string
        titleClass?: string
    }>(),
    {
        title: null,
        tag: 'h2',
        wrapperClass: 'mx-auto text-left mb-4 md:mb-6 lg:mb-8',
        titleClass: 'text-2xl md:text-4xl md:leading-tight text-[var(--primary)]'
    }
)
</script>

<template>
    <div :class="wrapperClass">
        <component :is="tag" :class="titleClass">
            <slot>
                {{ title }}
            </slot>
        </component>
    </div>
</template>