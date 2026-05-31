<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getNiceErrorMessage } from '~/utils/getNiceErrorMessage'
import { useMatchBySlug } from '~/composables/useMatchBySlug'
import PageTitle from '~/components/common/PageTitle.vue'
import PageContent from '~/components/common/PageContent.vue'
import SkeletonMatchDetails from '~/components/skeletons/SkeletonMatchDetails.vue'
import SkeletonPageContent from '~/components/skeletons/SkeletonPageContent.vue'
import ErrorState from '~/components/common/ErrorState.vue'

const { t } = useI18nText()

const route = useRoute()
const requestUrl = useRequestURL()
const slug = computed(() => String(route.params.slug || ''))

// Main data
const { item, fetching, error, refetch, ready } = useMatchBySlug(slug);
if (import.meta.server) {
    await ready
}

// Error
const errorMsg = computed(() => (error.value ? getNiceErrorMessage(error.value) : ''))
const errorDetails = computed(() => error.value?.message ?? '')

// Page title
const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')
const plainText = (value?: string | null) =>
    (value ?? '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
const seoDescription = computed(() => {
    const fromContent = plainText(item.value?.content)
    if (fromContent) return fromContent.slice(0, 180)
    return 'Деталі матчу ФК Чернiгiв: дата, рахунок, суперник та підсумки.'
})
const canonicalUrl = computed(() => new URL(`/matches/${slug.value}`, requestUrl.origin).toString())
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
    ogImage: () => item.value?.featuredImage?.node?.sourceUrl || undefined
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <!-- STATE: loading -->
        <div v-if="fetching" class="w-full text-left">
            <div class="h-8 md:h-12 bg-[var(--skeleton)] w-48 md:w-96 animate-pulse mb-4 md:mb-6 lg:mb-8"></div>
            <div class="max-w-5xl px-0 pb-12 sm:px-6 lg:px-8 mx-auto">
                <SkeletonMatchDetails />
                <SkeletonPageContent />
            </div>
        </div>

        <!-- STATE: loading -->
        <ErrorState v-else-if="error" title="Сталася помилка" :message="errorMsg" :details="errorDetails"
            @retry="refetch" />

        <!-- STATE: success -->
        <div v-else class="w-full text-left">
            <!-- Title -->
            <PageTitle :title="item?.title" wrapper-class="mx-auto text-left mb-0" />
            <!-- End Title -->

            <div class="max-w-5xl px-0 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto text-[var(--primary)]">
                <!-- Match Box -->
                <div
                    class="group mb-4 md:mb-6 lg:mb-8 flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-4 md:p-6 lg:p-8 dark:hover:border-transparent">
                    <div class="mb-4 w-full">
                        <h3 class="flex justify-between font-semibold text-black">
                            <span class="flex items-center text-sm sm:text-sm md:text-xl">{{ t('matches.details')
                            }}</span>
                            <span class="flex items-center">
                                <Icon name="material-symbols:calendar-month-sharp" size="24"
                                    class="w-10 h-10 text-black mr-1" />
                                <div>
                                    <h5
                                        class="-skew-3 bg-[var(--black)] text-[var(--btn-color-alt)] text-xs uppercase px-3 py-1">
                                        <span class="skew-3 inline-block">
                                            {{ useDateFormat(item?.match?.matchDate, 'ddd - DD.MM.YYYY', {
                                                locales: 'uk'
                                            })
                                            }} -
                                            <span v-if="item?.match?.matchTime">{{ item?.match?.matchTime?.slice(0, 5)
                                                }}</span>
                                            <span v-else>-:-</span>
                                        </span>

                                    </h5>
                                </div>
                            </span>
                        </h3>
                    </div>

                    <div class="aspect-w-16 aspect-h-11 my-4 w-full lg:max-w-md mx-auto">
                        <div :class="[
                            'flex justify-between text-black',
                            `match-box--${item?.match?.matchHomeAway?.[0] ?? 'home'}`
                        ]">
                            <!-- FC Chernigiv -->
                            <div class="w-1/3 text-center fc">
                                <img src="assets/images/logos/logo_black.svg" alt="FC Chernigiv"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]" />
                                <span class="text-xs md:text-base inline-block">{{ t('global.fc_chernigiv') }}</span>
                            </div>
                            <!-- Score -->
                            <div class="w-1/3 text-center content-center">
                                <div
                                    class="bg-[var(--black)] text-[var(--btn-color-alt)] transform -skew-3 inline-block text-2xl md:text-6xl font-bold py-6 px-4">
                                    {{ item?.match?.matchScore }}
                                </div>
                                <div v-if="item?.match?.matchPenalties" class="flex flex-col">
                                    <span class="text-sm">По пенальті:</span>
                                    <span
                                        class="bg-[var(--black)] text-[var(--btn-color-alt)] transform -skew-3 mx-auto px-2">
                                        {{ item?.match?.matchPenalties }}
                                    </span>
                                </div>
                            </div>
                            <!-- Oponent -->
                            <div class="w-1/3 text-center op">
                                <img v-if="item?.match?.matchOponentLogo?.node?.sourceUrl"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]"
                                    :src="item?.match?.matchOponentLogo?.node?.sourceUrl"
                                    :alt="item?.match?.matchOponentLogo?.node?.altText" />
                                <img v-else src="assets/images/logos/shield.svg" :alt="item?.match?.matchOponent"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]" />
                                <span class="text-xs md:text-base block">{{ item?.match?.matchOponent }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="block md:flex justify-between mt-2 w-full">
                        <div class="mt-auto mb-2 flex items-center gap-x-1">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">{{ item?.match?.matchPlace }}</h5>
                            </div>
                        </div>
                        <div class="mt-auto mb-2 flex items-center gap-x-1">
                            <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                            <div class="text-black">
                                <h5 class="text-sm text-black">{{ item?.tournaments?.nodes?.[0]?.name }}</h5>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- END Match box -->

                <!-- Content -->
                <PageContent :content="item?.content" variant="post" />
                <!-- End Content -->
            </div>
        </div>
    </div>
</template>
