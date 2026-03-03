<script setup lang="ts">
withDefaults(
    defineProps<{
        content?: string | null
        variant?: 'page' | 'post'
        pageWrapperClass?: string
        postWrapperClass?: string
        contentClass?: string
        emptyClass?: string
        emptyText?: string
    }>(),
    {
        content: null,
        variant: 'page',
        pageWrapperClass:
            'max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10 article',
        postWrapperClass: 'space-y-5 md:space-y-8 text-[var(--primary)] article',
        contentClass: 'prose max-w-none',
        emptyClass: 'text-[var(--primary)]',
        emptyText: 'Контент відсутній.'
    }
)
</script>

<template>
    <div v-if="variant === 'page'" :class="pageWrapperClass">
        <div class="w-full text-left">
            <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                <div v-if="content" :class="contentClass" v-html="content"></div>
                <div v-else :class="emptyClass">
                    {{ emptyText }}
                </div>
            </div>
        </div>
    </div>

    <div v-else :class="postWrapperClass">
        <div v-if="content" :class="contentClass" v-html="content"></div>
        <div v-else :class="emptyClass">
            {{ emptyText }}
        </div>
    </div>
</template>
