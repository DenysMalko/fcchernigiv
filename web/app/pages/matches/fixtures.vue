<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { computed } from 'vue'
import { useDateFormat } from '#imports';
import { useFixturesList } from '~/composables/useFixturesList'
import Tabs from '~/components/matches/Tabs.vue';
import NextMatch from '~/components/matches/NextMatch.vue';
import PageTitle from '~/components/common/PageTitle.vue';

const { t } = useI18nText()
const requestUrl = useRequestURL()

// Main data
const { items, fetching, error } = useFixturesList();

// Sort by date
const monthFormatter = new Intl.DateTimeFormat('uk-UA', { month: 'long' })
const groupedItems = computed(() => {
    const source = (items.value ?? []).slice(1)
    const groups: Array<{ key: string; monthLabel: string; items: typeof source }> = []
    const groupsMap = new Map<string, number>()

    source.forEach((item) => {
        const matchDate = item?.match?.matchDate
        if (!matchDate) return

        const date = new Date(matchDate)
        if (Number.isNaN(date.getTime())) return

        const year = date.getFullYear()
        const month = date.getMonth()
        const key = `${year}-${String(month + 1).padStart(2, '0')}`
        const monthLabelRaw = monthFormatter.format(date)
        const monthLabel = `${monthLabelRaw.charAt(0).toUpperCase() + monthLabelRaw.slice(1)} ${year}`

        const existingIndex = groupsMap.get(key)
        if (existingIndex === undefined) {
            groupsMap.set(key, groups.length)
            groups.push({ key, monthLabel, items: [item] })
            return
        }

        groups[existingIndex]?.items.push(item)
    })

    return groups.sort((a, b) => a.key.localeCompare(b.key))
})

const pageTitle = computed(() => t('matches.calendar_matches'))
const seoDescription = computed(() => 'Календар матчів ФК Чернiгiв: найближчі ігри, дати, час і суперники.')
const canonicalUrl = computed(() => new URL('/matches/fixtures', requestUrl.origin).toString())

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
            <PageTitle :title="t('matches.calendar_matches')" wrapper-class="mx-auto text-left mb-0" />
            <!-- End Title -->

            <div class="max-w-5xl px-0 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto text-[var(--primary)]">

                <!-- Tabs -->
                <Tabs />
                <!-- End Tabs -->

                <!-- Next match -->
                <NextMatch />
                <!-- END Next match -->

                <!-- STATE: loading -->
                <div v-if="fetching">
                    <SkeletonCalendar />
                </div>

                <!-- STATE: error -->
                <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                    :details="error?.message || ''" />

                <!-- STATE: success -->
                <!-- Calendar -->
                <div v-else v-for="group in groupedItems" :key="group.key">
                    <div class="text-lg md:text-xl font-semibold text-[var(--primary)] my-4">{{ group.monthLabel }}
                    </div>

                    <!-- Row -->
                    <NuxtLink v-for="item in group.items" :key="item.id" :to="`${item?.slug}`"
                        class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                        <div
                            class="grid grid-cols-2 xl:flex xl:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                            <div class="flex items-center">
                                <span class="border-r pr-4">
                                    <span v-if="item?.match?.matchHomeAway[0] == 'home'">Д</span>
                                    <span v-else>В</span>
                                </span>
                            </div>

                            <div class="flex items-center gap-x-1 w-40">
                                <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                                <div>
                                    <h5 class="text-sm text-black">{{ item?.match?.matchPlace }}</h5>
                                </div>
                            </div>

                            <div class="flex items-start justify-center flex-col">
                                <span
                                    class="bg-[var(--black)] text-[var(--btn-color-alt)] transform -skew-3 p-1 text-xl">
                                    <span class="inline-block transform skew-3">
                                        <span v-if="item?.match?.matchTime">{{ item?.match?.matchTime?.slice(0, 5)
                                            }}</span>
                                        <span v-else>-:-</span>
                                    </span>
                                </span>
                                <span
                                    class="bg-[var(--black)] text-[var(--btn-color-alt)] transform -skew-3 text-xs uppercase whitespace-nowrap p-1">
                                    <span class="inline-block transform skew-3">
                                        {{ useDateFormat(item?.match?.matchDate, 'ddd - DD.MM.YYYY', { locales: 'uk' })
                                        }}
                                    </span>
                                </span>
                            </div>

                            <div class="flex gap-4">
                                <div class="flex w-[48px] md:w-[96px]">
                                    <img v-if="item?.match?.matchOponentLogo?.node?.sourceUrl"
                                        class="mx-auto w-auto h-[48px] md:h-[96px]"
                                        :src="item?.match?.matchOponentLogo?.node?.sourceUrl"
                                        :alt="item?.match?.matchOponentLogo?.node?.altText" />
                                    <img v-else src="assets/images/logos/shield.svg" :alt="item?.match?.matchOponent"
                                        class="mx-auto w-auto h-[48px] md:h-[96px]" />
                                </div>
                                <div class="flex flex-col justify-center">
                                    <span class="text-xs md:text-2xl">{{ item?.match?.matchOponent }}</span>
                                </div>
                            </div>

                            <div class="flex lg:ml-auto lg:justify-center items-center gap-x-1">
                                <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                                <div>
                                    <h5 class="text-sm text-black">{{ item?.tournaments?.nodes?.[0]?.name }}</h5>
                                </div>
                            </div>
                        </div>
                    </NuxtLink>
                    <!-- End Row -->
                </div>
                <!-- End calendar -->
            </div>
        </div>
    </div>
</template>
