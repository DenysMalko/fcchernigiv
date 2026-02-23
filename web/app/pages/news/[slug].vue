<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePostBySlug } from '~/composables/usePostBySlug'
import PageHero from '~/components/common/PageHero.vue'
import PageContent from '~/components/common/PageContent.vue'
import SkeletonPageHero from '~/components/skeletons/SkeletonPageHero.vue'

const route = useRoute()
const appConfig = useAppConfig()
const slug = computed(() => String(route.params.slug || ''))

// Main Data
const { item, fetching, error } = usePostBySlug(slug)

const newsId = appConfig.wp.categories.news
const isNews = computed(() => {
    const nodes = item.value?.categories?.nodes ?? []
    return nodes.some((cat) => cat.categoryId === newsId);
})

// Page featured image
const heroBg = computed(() => {
    const url = item.value?.featuredImage?.node?.sourceUrl
    return url ? `url(${url})` : `url(/assets/images/title.jpg)`
})

// Page title
const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')
useHead({
    title: pageTitle
});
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
