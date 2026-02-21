<script setup lang="ts">
import { computed } from 'vue'
import { useLastMatch } from '~/composables/useLastMatch'

// Main Data
const { item, fetching, error } = useLastMatch()
</script>

<template>
    <!-- STATE: loading -->
    <div v-if="fetching" class="w-full ьі-4">
        <div role="status" class="group flex flex-col shadow-xs animate-pulse">
            <div role="status"
                class="flex items-center justify-center h-82 bg-[var(--skeleton)] rounded-base animate-pulse">
                <img class="my-4 max-w-24" src="assets/images/logos/logo_black.svg" alt="завантаження">
            </div>
        </div>
        <span class="sr-only">завантаження...</span>
    </div>

    <!-- STATE: error -->
    <div v-else-if="error" class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
        помилка: {{ error.message }}
    </div>

    <!-- STATE: success -->
    <!-- Card -->
    <NuxtLink v-else :to="`/matches/${item?.slug}`"
        class="group mb-4 flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-4 md:p-6 lg:p-8 dark:hover:border-transparent">
        <div class="mb-4 w-full">
            <h3 class="flex justify-between font-semibold text-black">
                <span class="flex items-center text-sm sm:text-sm md:text-xl">Останній матч</span>
                <span class="flex items-center">
                    <Icon name="material-symbols:calendar-month-sharp" size="24" class="w-10 h-10 text-black mr-1" />
                    <div>
                        <h5 class="text-xs text-black uppercase">
                            {{ useDateFormat(item?.match?.matchDate, 'ddd - DD.MM.YYYY', { locales: 'uk' }) }} - {{
                                item?.match?.matchTime?.slice(0, 5) }}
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
                    <img src="assets/images/logo_black.svg" alt="FC Chernigiv"
                        class="mx-auto w-auto h-[48px] md:h-[96px]" />
                    <span class="text-xs md:text-base">ФК Чернiгiв</span>
                </div>
                <!-- Score -->
                <div class="w-1/3 text-4xl md:text-6xl font-bold text-center content-center">{{ item?.match?.matchScore
                }}</div>
                <!-- Oponent -->
                <div class="w-1/3 text-center op">
                    <img v-if="item?.match?.matchOponentLogo?.node?.sourceUrl"
                        class="mx-auto w-auto h-[48px] md:h-[96px]"
                        :src="item?.match?.matchOponentLogo?.node?.sourceUrl"
                        :alt="item?.match?.matchOponentLogo?.node?.altText" />
                    <Icon v-else name="simple-icons:bitwarden" size="96"
                        class="mx-auto w-auto h-[48px] md:h-[96px] text-black mr-1" />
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

        <div class="match-box__read-more mt-2 mx-auto sm:mt-4">
            <NuxtLink :to="`/matches/${item?.slug}`"
                class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color)] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none">
                Детальніше
            </NuxtLink>
        </div>
    </NuxtLink>
    <!-- End Card -->
    <!-- End last match -->
</template>
