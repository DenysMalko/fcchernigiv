<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router';
import { useDateFormat } from '#imports';
import { useFotoList } from '~/composables/useFotoList'
import PageTitle from '~/components/common/PageTitle.vue';
import SkeletonFotoCard from '~/components/skeletons/SkeletonFotoCard.vue';
import logoGrey from '@/assets/images/logos/logo_grey.svg'

const { t } = useI18nText()

const appConfig = useAppConfig();
const route = useRoute();
const requestUrl = useRequestURL()
const defaultFotoId = appConfig.wp.categories.foto;
const categoryIn = computed<number[]>(() => {
    const raw = route.query.catId
    const key = String(Array.isArray(raw) ? raw[0] : raw || '').trim()

    const id = (appConfig.wp.categories as Record<string, number | undefined>)[key]

    return typeof id === 'number' ? [id] : [defaultFotoId]
})

// Main data
const { items, fetching, error } = useFotoList(categoryIn)

const pageTitle = computed(() => t('media.foto'))
const seoDescription = computed(() => 'Фотогалереї ФК Чернiгiв: фото з матчів, тренувань та клубних подій.')
const canonicalUrl = computed(() => new URL('/media/foto', requestUrl.origin).toString())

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
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <PageTitle :title="t('media.foto')" />
            <!-- End Title -->

            <!-- STATE: loading -->
            <div v-if="fetching" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="value in 3" role="status"
                    class="group flex flex-col shadow-xs animate-pulse border-b border-[var(--skeleton)]">
                    <SkeletonFotoCard />
                </div>
            </div>

            <!-- STATE: error -->
            <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                :details="error?.message || ''" />

            <!-- STATE: success -->
            <!-- Grid -->
            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Card -->
                <NuxtLink v-for="post in items" :to="`foto/${post.slug}`"
                    class="group flex flex-col focus:outline-hidden border-b border-[var(--primary)] mb-4 pb-4 md:pb-6 lg:pb-8"
                    href="/media/foto/gallery-1">
                    <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                        <NuxtImg v-if="post.featuredImage?.node?.sourceUrl"
                            class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                            :src="post.featuredImage?.node?.sourceUrl"
                            :alt="post.featuredImage?.node?.altText || post.title"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy"
                            decoding="async" />
                        <img v-else
                            class="size-full absolute top-0 start-0 object-contain md:object-none group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                            :src="logoGrey" alt="відео">
                    </div>

                    <div class="mt-4 md:mt-6 lg:mt-8">
                        <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">{{ post.title }}
                        </h3>
                        <div class="flex mt-4 justify-between items-center">
                            <p
                                class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                {{ t('media.foto_details') }}
                                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </p>
                            <p
                                class="transform -skew-3 bg-[var(--yellow)] px-3 text-black text-sm text-[var(--primary)]">
                                <span class="transform skew-3 inline-block">
                                    {{ useDateFormat(post.date, 'DD.MM.YYYY') }}
                                </span>
                            </p>
                        </div>
                    </div>
                </NuxtLink>
                <!-- End Card -->
            </div>
        </div>
    </div>
</template>
