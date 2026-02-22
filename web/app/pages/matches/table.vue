<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { ref } from 'vue'
import TournamentToggle from '~/components/common/TournamentToggle.vue'
import SeasonToggle from '~/components/common/SeasonToggle.vue'
import Tabs from '~/components/matches/Tabs.vue'
import { useTableView } from '~/composables/useTableView'
import PageTitle from '~/components/common/PageTitle.vue'
import SkeletonTable from '~/components/skeletons/SkeletonTable.vue'

const { t } = useI18nText()

const tournament = ref('')
const season = ref('')

// Main data
const { item, fetching, error } = useTableView(tournament, season)

// Page title
useHead({
    title: t('matches.table_matches')
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <PageTitle :title="t('matches.table_matches')" wrapper-class="mx-auto text-left mb-0" />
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

                <!-- STATE: loading -->
                <div v-if="fetching">
                    <SkeletonTable />
                </div>

                <!-- STATE: error -->
                <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                    :details="error?.message || ''" />

                <!-- STATE: success -->
                <div v-else>
                    <div v-if="item" class="prose max-w-none" v-html="item?.content"></div>
                    <div v-else class="text-[var(--primary)]">
                        Контент відсутній.
                    </div>
                </div>


                <!-- Table -->
                <table class="min-w-full divide-y divide-[var(--primary)]">
                    <thead class="bg-[var(--header-bg)] text-black">
                        <tr>
                            <th scope="col" class="px-4 md:px-6 py-3 text-start">
                                <span class="text-xs font-semibold uppercase w-3xl">Команда</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center">
                                <span class="text-xs font-semibold uppercase">М</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                                <span class="text-xs font-semibold uppercase">В</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                                <span class="text-xs font-semibold uppercase">Н</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                                <span class="text-xs font-semibold uppercase">П</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                                <span class="text-xs font-semibold uppercase">ЗАБ</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                                <span class="text-xs font-semibold uppercase">ПРО</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center">
                                <span class="text-xs font-semibold uppercase">РIЗ</span>
                            </th>

                            <th scope="col" class="px-4 md:px-6 py-3 text-center">
                                <span class="text-xs font-semibold uppercase">О</span>
                            </th>
                        </tr>
                    </thead>

                    <tbody class="divide-y divide-[var(--primary)]">
                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">1.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_buk.png" alt="Avatar">
                                        <span class="text-sm">Буковина</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">13</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">0</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">36</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">24</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">42</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">2.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_cho.png" alt="Avatar">
                                        <span class="text-sm">Чорноморець</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowra text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">5</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">1</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">22</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">8</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">25</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">3.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_lb.png" alt="Avatar">
                                        <span class="text-sm">Лівий Берег</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">26</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">33</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->
                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">1.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_buk.png" alt="Avatar">
                                        <span class="text-sm">Буковина</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">13</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">0</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">36</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">24</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">42</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">2.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_cho.png" alt="Avatar">
                                        <span class="text-sm">Чорноморець</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowra text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">5</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">1</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">22</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">8</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">25</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">3.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_lb.png" alt="Avatar">
                                        <span class="text-sm">Лівий Берег</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">26</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">33</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->
                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">1.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_buk.png" alt="Avatar">
                                        <span class="text-sm">Буковина</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">13</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">0</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">36</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">24</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">42</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">2.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_cho.png" alt="Avatar">
                                        <span class="text-sm">Чорноморець</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowra text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">5</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">1</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">22</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">8</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">25</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">3.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_lb.png" alt="Avatar">
                                        <span class="text-sm">Лівий Берег</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">26</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">33</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->
                    </tbody>
                </table>
                <!-- End Table -->
            </div>
        </div>
    </div>
</template>
