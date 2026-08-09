<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { computed, ref, nextTick, watch } from 'vue'
import { useNewsList } from '~/composables/useNewsList'
import { useDateFormat } from '#imports'
import PageTitle from '~/components/common/PageTitle.vue'
import SkeletonNewsCard from '~/components/skeletons/SkeletonNewsCard.vue'
import logoGrey from '@/assets/images/logos/logo_grey.svg'

const { t } = useI18nText()

const appConfig = useAppConfig();
const newsId = appConfig.wp.categories.news;
const requestUrl = useRequestURL()

// Main Data
const { items, fetching, error, hasNextPage, loadMore, ready } = useNewsList([newsId])
if (import.meta.server) {
    await ready
}

// Load more news
const savedY = ref<number | null>(null)

function onLoadMore() {
    if (import.meta.client) {
        savedY.value = window.scrollY
    }
    loadMore()
}

watch(fetching, async (isFetching) => {
    if (!import.meta.client) return
    if (!isFetching && savedY.value !== null) {
        await nextTick()
        window.scrollTo({ top: savedY.value, behavior: 'auto' })
        savedY.value = null
    }
})

const pageTitle = computed(() => t('news.title'))
const seoDescription = computed(() => 'Останні новини ФК Чернiгiв: анонси, результати, події клубу та офіційні повідомлення.')
const canonicalUrl = computed(() => new URL('/news', requestUrl.origin).toString())

useHead({
    title: pageTitle,
    link: [
        { rel: 'canonical', href: canonicalUrl }
    ]
});
useSeoMeta({
    title: pageTitle,
    description: seoDescription,
    ogTitle: pageTitle,
    ogDescription: seoDescription
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10 news-page">
        <div class="w-full text-left">
            <!-- Title -->
            <PageTitle :title="t('news.title')" />
            <!-- End Title -->

            <!-- FIRST LOAD -->
            <div v-if="fetching && items.length === 0"
                class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                <div v-for="n in 9" :key="`sk-first-${n}`"
                    class="border-b border-[var(--skeleton)] pb-4 md:pb-6 lg:pb-8 animate-pulse">
                    <SkeletonNewsCard />
                </div>
            </div>

            <!-- STATE: error -->
            <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                :details="error?.message || ''" />

            <!-- STATE: success -->
            <!-- Grid -->
            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                <!-- Card -->
                <NuxtLink v-for="post in items" :key="post.id" :to="`/news/${post.slug}`"
                    class="group flex flex-col focus:outline-hidden border-b border-[var(--primary)] pb-4 md:pb-6 lg:pb-8">
                    <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                        <img v-if="post.news?.newsMini?.node?.sourceUrl || post.featuredImage?.node?.sourceUrl"
                            class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                            :src="post.news?.newsMini?.node?.sourceUrl || post.featuredImage?.node?.sourceUrl"
                            :alt="post.news?.newsMini?.node?.altText || post.featuredImage?.node?.altText || post.title" />
                        <img v-else
                            class="size-full absolute top-0 start-0 object-contain md:object-none group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                            :src="logoGrey" :alt="post?.title">
                    </div>

                    <div class="mt-7">
                        <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">{{ post.title }}</h3>
                        <div class="flex mt-4 justify-between items-center">
                            <p
                                class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                {{ t('news.read_news') }}
                                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </p>
                            <p
                                class="transform -skew-3 bg-[var(--yellow)] px-3 text-black text-sm text-[var(--primary)]">
                                <span class="transform skew-3 inline-block">
                                    {{
                                        useDateFormat(post.date, 'DD.MM.YYYY')
                                    }}
                                </span>
                            </p>
                        </div>
                    </div>
                </NuxtLink>
                <!-- End Card -->
            </div>
            <!-- End Grid -->

            <!-- Skeleton on loading -->
            <div v-if="fetching" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 m-4 md:mt-6 lg:mt-8">
                <div v-for="n in 6" :key="`sk-more-${n}`"
                    class="border-b border-[var(--skeleton)] pb-4 md:pb-6 lg:pb-8 animate-pulse">
                    <SkeletonNewsCard />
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
