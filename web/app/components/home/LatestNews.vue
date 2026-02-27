<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { useLatestNews } from '~/composables/useLatestNews'
import { useDateFormat } from '#imports';
import SkeletonNewsCard from '../skeletons/SkeletonNewsCard.vue';
import PageTitle from '../common/PageTitle.vue';
import logoGrey from '@/assets/images/logos/logo_grey.svg'

const { t } = useI18nText()

const appConfig = useAppConfig();
const newsId = appConfig.wp.categories.news;
const heroId = appConfig.wp.categories.hero;

// Main data
const { items, fetching, error } = useLatestNews([newsId], [heroId], 3)
</script>

<template>
    <section id="latest-news">
        <!-- Card Blog -->
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <div class="w-full text-left">
                <!-- Title -->
                <PageTitle :title="t('news.last_news')" />
                <!-- End Title -->

                <!-- STATE: Loading -->
                <div v-if="fetching">
                    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                        <div v-for="value in 3" role="status" class="group flex flex-col shadow-xs animate-pulse">
                            <SkeletonNewsCard />
                        </div>
                    </div>
                </div>

                <!-- STATE: error -->
                <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                    :details="error?.message || ''" />

                <!-- STATE: success -->
                <!-- Grid -->
                <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                    <div v-for="post in items" :key="post.id" class="group flex flex-col focus:outline-hidden">
                        <!-- Card -->
                        <NuxtLink :to="`/news/${post.slug}`" class="focus:outline-hidden">
                            <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                                <NuxtImg v-if="post.featuredImage?.node?.sourceUrl"
                                    class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                                    :src="post.featuredImage?.node?.sourceUrl"
                                    :alt="post.featuredImage?.node?.altText || post.title"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy"
                                    decoding="async" />
                                <img v-else
                                    class="size-full absolute top-0 start-0 object-contain md:object-none group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                                    :src="logoGrey" :alt="post?.title">
                            </div>

                            <div class="mt-4 md:mt-6 lg:mt-8">
                                <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">
                                    {{ post.title }}
                                </h3>
                                <div class="flex mt-4 justify-between items-center">
                                    <p
                                        class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                        {{ t('news.read_news') }}
                                        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                                            height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="m9 18 6-6-6-6" />
                                        </svg>
                                    </p>
                                    <p class="bg-[var(--yellow)] text-[var(--black)] transform -skew-3 px-3 text-sm">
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
                </div>
                <!-- End Grid -->
            </div>
            <!-- End Card Blog -->
        </div>
    </section>
</template>
