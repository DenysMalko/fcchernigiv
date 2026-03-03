<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePostBySlug } from '~/composables/usePostBySlug'
import PageHero from '~/components/common/PageHero.vue'
import PageContent from '~/components/common/PageContent.vue'
import SkeletonPageHero from '~/components/skeletons/SkeletonPageHero.vue'
import titleFallback from '@/assets/images/title.jpg'

const route = useRoute()
const appConfig = useAppConfig()
const requestUrl = useRequestURL()
const slug = computed(() => String(route.params.slug || ''))

// Main Data
const { item, fetching, error, ready } = usePostBySlug(slug)
if (import.meta.server) {
    await ready
}

const newsId = appConfig.wp.categories.news
const isNews = computed(() => {
    const nodes = item.value?.categories?.nodes ?? []
    return nodes.some((cat) => cat.categoryId === newsId);
})

// Page featured image
const heroBg = computed(() => {
    const url = item.value?.featuredImage?.node?.sourceUrl
    return url ? `url(${url})` : `url(${titleFallback})`
})

const plainText = (value?: string | null) =>
    (value ?? '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()

const seoDescription = computed(() => {
    const fromExcerpt = plainText(item.value?.excerpt)
    if (fromExcerpt) return fromExcerpt

    const fromContent = plainText(item.value?.content)
    if (fromContent) return fromContent.slice(0, 180)

    return 'Новини ФК Чернiгiв'
})

const canonicalUrl = computed(() => {
    return new URL(`/news/${slug.value}`, requestUrl.origin).toString()
})

watch([fetching, error, item], ([isFetching, currentError, currentItem]) => {
    if (!isFetching && !currentError && !currentItem) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Новину не знайдено'
        })
    }
}, { immediate: true })

// Page title + SEO
const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')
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
    ogDescription: seoDescription,
    ogType: 'article',
    ogImage: () => item.value?.featuredImage?.node?.sourceUrl || undefined
})
</script>

<template>
    <!-- STATE: loading -->
    <div v-if="fetching">
        <SkeletonPageHero />
    </div>

    <!-- STATE: error -->
    <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
        :details="error?.message || ''" />

    <!-- STATE: success -->
    <div v-else>
        <!-- Page Hero -->
        <PageHero :background-image="heroBg" :title="item?.title" fallback-title="Пост не знайдено" />

        <!-- Content -->
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10 article">
            <div class="w-full text-left">
                <!-- Blog Article -->
                <div class="max-w-5xl pt-6 lg:pt-10 pb-12 mx-auto">
                    <div class="max-w-4xl">
                        <!-- Avatar Media -->
                        <div v-if="isNews" class="flex justify-between items-center mb-6">
                            <div class="flex w-full sm:items-center gap-x-5 sm:gap-x-3">
                                <div class="grow">
                                    <div class="flex justify-between items-center gap-x-2">
                                        <div>
                                            <ul class="text-xs text-[var(--primary)]">
                                                <li
                                                    class="flex gap-2 items-center relative pe-6 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-2 before:-translate-y-1/2 before:size-1 before:bg-gray-300 before:rounded-full dark:text-[var(--primary)]">
                                                    <Icon name="material-symbols:calendar-clock-outline-sharp" size="24"
                                                        class="w-10 h-10 text-[var(--primary)]" />
                                                    <span
                                                        class="bg-[var(--yellow)] text-[var(--black)] inline-block transform -skew-3 py-1 px-2 text-sm">
                                                        <span class="inline-block transform skew-3">
                                                            {{ useDateFormat(item?.date, 'DD.MM.YYYY', {
                                                                locales: 'uk'
                                                            }) }}
                                                        </span>
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- End Avatar Media -->

                        <!-- Content -->
                        <PageContent :content="item?.content" variant="post"
                            post-wrapper-class="space-y-5 md:space-y-8 text-[var(--primary)]" />
                        <!-- End Content -->
                    </div>
                </div>
                <!-- End Blog Article -->
            </div>
        </div>
        <!-- End Content -->
    </div>
</template>
