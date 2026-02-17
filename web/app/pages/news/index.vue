<script setup lang="ts">
import { ref, nextTick, watch } from 'vue'
import { useNewsList } from '~/composables/useNewsList'
import { useDateFormat } from '#imports';

const appConfig = useAppConfig();
const newsId = appConfig.wp.categories.news;
const { items, fetching, error, hasNextPage, loadMore } = useNewsList([newsId])

const savedY = ref<number | null>(null)

function onLoadMore() {
    savedY.value = window.scrollY
    loadMore()
}

watch(fetching, async (isFetching) => {
    if (!isFetching && savedY.value !== null) {
        await nextTick()
        window.scrollTo({ top: savedY.value, behavior: 'auto' })
        savedY.value = null
    }
})

useHead({
    title: 'Новини'
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10 news-page">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Новини</h2>
            </div>
            <!-- End Title -->

            <!-- FIRST LOAD -->
            <div v-if="fetching && items.length === 0"
                class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                <div v-for="n in 9" :key="`sk-first-${n}`"
                    class="border-b border-[var(--primary)] pb-4 md:pb-6 lg:pb-8 animate-pulse">
                    <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden bg-[var(--skeleton)]"></div>
                    <div class="mt-7 space-y-3">
                        <div class="h-5 w-3/4 bg-[var(--skeleton)]"></div>
                        <div class="h-4 w-1/2 bg-[var(--skeleton)]"></div>
                    </div>
                </div>
            </div>

            <!-- STATE: error -->
            <div v-else-if="error">Ошибка: {{ error.message }}</div>

            <!-- STATE: success -->
            <!-- Grid -->
            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                <!-- Card -->
                <NuxtLink v-for="post in items" :key="post.id" :to="`/news/${post.slug}`"
                    class="group flex flex-col focus:outline-hidden border-b border-[var(--primary)] pb-4 md:pb-6 lg:pb-8">
                    <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                        <img class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                            :src="post.featuredImage?.node?.sourceUrl" :alt="post.featuredImage?.node?.altText" />
                    </div>

                    <div class="mt-7">
                        <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">{{ post.title }}</h3>
                        <div class="flex mt-4 justify-between items-center">
                            <p
                                class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                Читати новину
                                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </p>
                            <p class="text-sm text-[var(--primary)]">{{ useDateFormat(post.date, 'DD.MM.YYYY') }}</p>
                        </div>
                    </div>
                </NuxtLink>
                <!-- End Card -->
            </div>
            <!-- End Grid -->

            <!-- Skeleton on loading -->
            <div v-if="fetching" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 m-4 md:mt-6 lg:mt-8">
                <div v-for="n in 6" :key="`sk-more-${n}`"
                    class="border-b border-[var(--primary)] pb-4 md:pb-6 lg:pb-8 animate-pulse">
                    <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden bg-[var(--skeleton)]"></div>
                    <div class="mt-7 space-y-3">
                        <div class="h-5 w-3/4 bg-[var(--skeleton)]"></div>
                        <div class="h-4 w-1/2 bg-[var(--skeleton)]"></div>
                    </div>
                </div>
            </div>
            <!-- End Skeleton on loading -->

            <!-- Load more -->
            <div class="mx-auto text-center my-4 md:my-6 lg:my-8">
                <button
                    class="cursor-pointer more-news py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-[var(--primary)] border border-transparent text-[var(--bg)] hover:opacity-75 focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none"
                    type="button" @click="onLoadMore" :disabled="fetching || !hasNextPage">
                    {{ hasNextPage ? (fetching ? 'Завантаження…' : 'Бiльше новин') : 'Більше немає' }}
                </button>
            </div>
            <!-- End Title -->
        </div>
    </div>
</template>

<style scoped>
.news-page {
    overflow-anchor: none;
}
</style>