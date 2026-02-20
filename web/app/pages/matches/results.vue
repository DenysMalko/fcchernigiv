<script setup lang="ts">
import { computed, ref } from 'vue'
import TournamentToggle from '~/components/common/TournamentToggle.vue';
import SeasonToggle from '~/components/common/SeasonToggle.vue';
import Tabs from '~/components/matches/Tabs.vue';
import LastMatch from '~/components/matches/LastMatch.vue';
import { useMatchesResultsView } from '~/composables/useMatchesResults'

const tournament = ref('')
const season = ref('')

const { items, fetching, error } = useMatchesResultsView(tournament, season)

const monthFormatter = new Intl.DateTimeFormat('uk-UA', { month: 'long' })

const groupedItems = computed(() => {
    const source = items.value ?? []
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

    return groups.sort((a, b) => b.key.localeCompare(a.key))
})

useHead({
    title: 'Результати'
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-0">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Результати матчів</h2>
            </div>
            <!-- End Title -->
            <div class="max-w-5xl px-0 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto text-[var(--primary)]">

                <!-- Tabs -->
                <Tabs />
                <!-- End Tabs -->

                <div class="flex justify-between mb-4">
                    <!-- Season Toggle -->
                    <TournamentToggle v-model="tournament" />
                    <!-- End Season Toggle -->

                    <!-- Season Toggle -->
                    <SeasonToggle v-model="season" />
                    <!-- End Season Toggle -->
                </div>

                <!-- Content -->

                <!-- Latest News -->
                <LastMatch />
                <!-- END Latest News -->

                <!-- STATE: loading / error -->
                <div v-if="fetching"
                    class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
                    Завантаження…
                </div>
                <div v-else-if="error"
                    class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
                    Помилка: {{ error.message }}
                </div>

                <div v-else>
                    <template v-for="group in groupedItems" :key="group.key">
                        <div class="text-lg md:text-xl font-semibold text-[var(--primary)] my-4">{{ group.monthLabel }}
                        </div>

                        <NuxtLink v-for="item in group.items" :key="item.id" :to="`matches/${item?.slug}`"
                            class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                            <div
                                class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                                <div class="flex items-center">
                                    <span class="border-r pr-4">
                                        <span v-if="item?.match?.matchHomeAway[0] == 'home'">Д</span>
                                        <span v-else>В</span>
                                    </span>
                                </div>

                                <div class="flex items-center gap-x-1 w-32">
                                    <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                                    <div>
                                        <h5 class="text-sm text-black">{{ item?.match?.matchPlace }}</h5>
                                    </div>
                                </div>

                                <div class="flex items-start justify-center flex-col">
                                    <span class="text-xl">{{ item?.match?.matchTime?.slice(0, 5) }}</span>
                                    <span class="text-xs uppercase whitespace-nowrap">
                                        {{ useDateFormat(item?.match?.matchDate, 'ddd - DD.MM.YYYY', { locales: 'uk' })
                                        }}</span>
                                </div>

                                <div class="flex gap-4 md:min-w-md">
                                    <div :class="[
                                        'flex justify-between text-black w-full',
                                        `match-box--${item?.match?.matchHomeAway?.[0] ?? 'home'}`
                                    ]">
                                        <!-- FC Chernigiv -->
                                        <div class="w-1/3 text-center fc">
                                            <img src="assets/images/logo_black.svg" alt="FC Chernigiv"
                                                class="mx-auto w-auto h-[24px] md:h-[48px]" />
                                            <span class="text-xs md:text-base">ФК Чернiгiв</span>
                                        </div>
                                        <!-- Score -->
                                        <div class="w-1/3 text-4xl md:text-6xl font-bold text-center">
                                            {{ item?.match?.matchScore }}
                                        </div>
                                        <!-- Oponent -->
                                        <div class="w-1/3 text-center op">
                                            <img v-if="item?.match?.matchOponentLogo?.node?.sourceUrl"
                                                class="mx-auto w-auto h-[24px] md:h-[48px]"
                                                :src="item?.match?.matchOponentLogo?.node?.sourceUrl"
                                                :alt="item?.match?.matchOponentLogo?.node?.altText" />
                                            <Icon v-else name="simple-icons:bitwarden" size="48"
                                                class="mx-auto w-auto h-[24px] md:h-[48px] text-black mr-1" />
                                            <span class="text-xs md:text-base block">{{ item?.match?.matchOponent
                                                }}</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="flex lg:ml-auto lg:justify-center items-center gap-x-1">
                                    <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                                    <div>
                                        <h5 class="text-sm text-black whitespace-nowrap">{{
                                            item?.tournaments?.nodes?.[0]?.name }}</h5>
                                    </div>
                                </div>
                            </div>
                        </NuxtLink>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>
