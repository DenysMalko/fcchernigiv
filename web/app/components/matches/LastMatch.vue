<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { useLastMatch } from '~/composables/useLastMatch'
import SkeletonMatchDetails from '../skeletons/SkeletonMatchDetails.vue';

const { t } = useI18nText()

// Main Data
const { item, fetching, error } = useLastMatch()
</script>

<template>
    <!-- STATE: loading -->
    <div v-if="fetching" class="w-full mb-4">
        <SkeletonMatchDetails />
    </div>

    <!-- STATE: error -->
    <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
        :details="error?.message || ''" />

    <!-- STATE: success -->
    <!-- Card -->
    <NuxtLink v-else :to="`/matches/${item?.slug}`"
        class="group mb-4 flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-4 md:p-6 lg:p-8 dark:hover:border-transparent">
        <div class="mb-4 w-full">
            <h3 class="flex justify-between font-semibold text-black">
                <span class="flex items-center text-sm sm:text-sm md:text-xl">{{ t('matches.last_match') }}</span>
                <span class="flex items-center">
                    <Icon name="material-symbols:calendar-month-sharp" size="24" class="w-10 h-10 text-black mr-1" />
                    <div>
                        <h5 class="bg-[var(--black)] text-[var(--btn-color-alt)] text-xs uppercase px-3 py-1 -skew-3">
                            <span class="skew-3 inline-block">
                                {{ useDateFormat(item?.match?.matchDate, 'ddd - DD.MM.YYYY', { locales: 'uk' }) }} -
                                <span v-if="item?.match?.matchTime">{{ item?.match?.matchTime?.slice(0, 5) }}</span>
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
                    <span class="text-xs md:text-base inline-block leading-none mt-2">{{ t('global.fc_chernigiv')
                    }}</span>
                </div>
                <!-- Score -->
                <div class="w-1/3 text-center content-center">
                    <div
                        class="bg-[var(--black)] text-[var(--btn-color-alt)] transform -skew-3 inline-block text-2xl md:text-6xl font-bold">
                        {{ item?.match?.matchScore }}
                    </div>
                    <div v-if="item?.match?.matchPenalties" class="flex flex-col">
                        <span class="text-sm">По пенальті:</span>
                        <span class="bg-[var(--black)] text-[var(--btn-color-alt)] transform -skew-3 mx-auto px-2">
                            {{ item?.match?.matchPenalties }}
                        </span>
                    </div>
                </div>
                <!-- Oponent -->
                <div class="w-1/3 text-center op">
                    <img v-if="item?.match?.matchOponentLogo?.node?.sourceUrl"
                        class="mx-auto w-auto h-[48px] md:h-[96px]"
                        :src="item?.match?.matchOponentLogo?.node?.sourceUrl"
                        :alt="item?.match?.matchOponentLogo?.node?.altText || item?.match?.matchOponent" sizes="96px" />
                    <img v-else src="assets/images/logos/shield.svg" :alt="item?.match?.matchOponent"
                        class="mx-auto w-auto h-[48px] md:h-[96px]" />
                    <span class="text-xs md:text-base block leading-none mt-2">{{ item?.match?.matchOponent }}</span>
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
                {{ t('global.more_details') }}
            </NuxtLink>
        </div>
    </NuxtLink>
    <!-- End Card -->
    <!-- End last match -->
</template>
