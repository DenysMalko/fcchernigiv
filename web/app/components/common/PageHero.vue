<script setup lang="ts">
withDefaults(
    defineProps<{
        backgroundImage: string
        title?: string | null
        fallbackTitle?: string
    }>(),
    {
        title: null,
        fallbackTitle: 'Сторінку не знайдено'
    }
)
</script>

<template>
    <div class="relative">
        <div class="
            h-80 md:h-[80dvh]
            flex
            flex-col
            bg-cover
            bg-center
            bg-no-repeat
            before:content-['']
            before:absolute
            before:inset-x-0
            before:bottom-0
            before:h-1/2
            before:bg-gradient-to-t
            before:from-black/70
            before:to-transparent
            before:pointer-events-none
            " :style="{ backgroundImage }">
            <div class="z-1 mt-auto mx-auto max-w-[96rem] w-full p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
                <h1 class="bg-[var(--header-bg)] p-4 text-2xl md:text-3xl md:leading-tight text-black">
                    {{ title || fallbackTitle }}
                </h1>
            </div>
        </div>
    </div>
</template>
