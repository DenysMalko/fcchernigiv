<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { computed } from 'vue'
import { useLastResults } from '~/composables/useLastResults'

const { t } = useI18nText()

// Main Data
const { items, fetching, error } = useLastResults()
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
    <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
        :details="error?.message || ''" />

    <!-- STATE: success -->
    <!-- Card -->
    <div v-else
        class="group flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent hover:shadow-lg hover:shadow-yellow-500/30 focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-4 md:p-6 lg:p-8 pb-0 md:pb-0 lg:pb-0 dark:hover:border-transparent dark:hover:shadow-black/40 dark:focus:border-transparent dark:focus:shadow-black/40">
        <div class="mb-4">
            <h3 class="flex justify-between font-semibold text-black">
                <span class="flex items-center text-sm sm:text-sm md:text-xl">{{ t('matches.results_matches') }}</span>
                <span class="flex items-center">
                    <Icon name="material-symbols:lists" size="24" class="w-10 h-10 text-black mr-1" />
                    <div>
                        <h5 class="text-xs text-black">
                            <NuxtLink :to="`/matches/results`">{{ t('matches.all_results') }}</NuxtLink>
                        </h5>
                    </div>
                </span>
            </h3>
        </div>

        <div class="aspect-w-16 aspect-h-11 mt-2">
            <div class="table-auto w-full text-sm md:text-base text-black">
                <NuxtLink v-for="item in items" :to="`matches/${item?.slug}`" :class="[
                    'flex flex-row w-full border-t content-center py-2 hover:opacity-75',
                    `match-box--results match-box--${item?.match?.matchHomeAway?.[0] ?? 'home'}`
                ]">
                    <div
                        class="bg-[var(--black)] text-[var(--btn-color-alt)] px-2 basis-2/12 -order-3 transform -skew-3 text-sm self-center">
                        <span class="inline-block transform skew-3">
                            {{ useDateFormat(item?.match?.matchDate, 'DD.MM.YYYY') }}
                        </span>
                    </div>
                    <div class="basis-5/12 px-2 fc self-center leading-none">{{ t('global.fc_chernigiv') }}</div>
                    <div
                        class="bg-[var(--black)] text-[var(--btn-color-alt)] basis-2/12 text-center transform -skew-3 text-sm self-center">
                        <span class="inline-block transform skew-3">
                            {{ item?.match?.matchScore }}
                            <span v-if="item?.match?.matchPenalties">*</span>
                        </span>
                    </div>
                    <div class="basis-5/12 px-2 op self-center leading-none">{{ item?.match?.matchOponent }}</div>
                </NuxtLink>
            </div>
        </div>
    </div>
    <!-- End Card -->
</template>
