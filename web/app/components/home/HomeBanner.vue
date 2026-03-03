<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { useHomeBanner } from '~/composables/useHomeBanner'
import titleFallback from '@/assets/images/title.jpg'

const { t } = useI18nText()

const appConfig = useAppConfig();
const homeBannerId = appConfig.wp.categories.homeBanner;

// Main data
const { items, fetching, error } = useHomeBanner([homeBannerId], 1);

const plainExcerpt = computed(() =>
    (items.value?.excerpt ?? '').replace(/<[^>]*>/g, '').trim()
)
const bannerImageSrc = computed(() => items.value?.featuredImage?.node?.sourceUrl || titleFallback)
const bannerImageAlt = computed(() => items.value?.featuredImage?.node?.altText || items.value?.title || 'ФК Чернiгiв')
</script>

<template>
    <!-- Features -->
    <section id="donate" class="w-full mx-auto bg-[var(--header-bg)]">
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">

            <!-- STATE: Loading -->
            <div v-if="fetching">
                <div class="md:grid md:grid-cols-1 md:items-center md:gap-12 xl:gap-32">
                    <div role="status" class="flex items-center justify-center h-82 rounded-base animate-pulse">
                        <img class="my-4" src="assets/images/logos/logo_black.svg" alt="завантаження">
                    </div>
                </div>
                <span class="sr-only">завантаження...</span>
            </div>

            <!-- STATE: error -->
            <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                :details="error?.message || ''" />

            <!-- STATE: success -->
            <!-- Grid -->
            <div v-else class="md:grid md:grid-cols-2 md:items-center md:gap-12 xl:gap-32">
                <div>
                    <img :src="bannerImageSrc" :alt="bannerImageAlt" loading="lazy" decoding="async" />
                </div>
                <!-- End Col -->

                <div class="mt-5 sm:mt-10 lg:mt-0">
                    <div class="space-y-6 sm:space-y-8">
                        <!-- Title -->
                        <div class="space-y-2 md:space-y-4">
                            <h2 class="font-bold text-3xl lg:text-4xl text-black">
                                {{ items?.title }}
                            </h2>
                            <p class="text-black">
                                {{ plainExcerpt }}
                            </p>
                        </div>
                        <!-- End Title -->
                        <div class="mt-2 sm:mt-4">
                            <NuxtLink :to="`/news/${items?.slug}`"
                                class="bg-[var(--black)] text-[var(--btn-color-alt)] py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium  border border-transparent hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none">
                                {{ t('global.more_details') }}
                            </NuxtLink>
                        </div>
                    </div>
                </div>
                <!-- End Col -->
            </div>
            <!-- End Grid -->
        </div>
    </section>
    <!-- End Features -->
</template>
