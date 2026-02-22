<script setup lang="ts">
withDefaults(
    defineProps<{
        content?: string | null
        useArticleClass?: boolean
        emptyText?: string
    }>(),
    {
        content: null,
        useArticleClass: true,
        emptyText: 'Контент відсутній.'
    }
)
</script>

<template>
    <div
        :class="[
            'max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10',
            { article: useArticleClass }
        ]">
        <div class="w-full text-left">
            <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                <div v-if="content" class="prose max-w-none" v-html="content"></div>
                <div v-else class="text-[var(--primary)]">
                    {{ emptyText }}
                </div>
            </div>
        </div>
    </div>
</template>
