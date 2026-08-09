<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { ref } from 'vue'
import TournamentToggle from '~/components/common/TournamentToggle.vue'
import SeasonToggle from '~/components/common/SeasonToggle.vue'
import Tabs from '~/components/matches/Tabs.vue'
import { useTableView } from '~/composables/useTableView'
import PageTitle from '~/components/common/PageTitle.vue'
import PageContent from '~/components/common/PageContent.vue'
import SkeletonTable from '~/components/skeletons/SkeletonTable.vue'

const { t } = useI18nText()
const requestUrl = useRequestURL()

const tournament = ref('')
const season = ref('')

// Main data
const { item, fetching, error } = useTableView(tournament, season)

const pageTitle = computed(() => t('matches.table_matches'))
const seoDescription = computed(() => 'Турнірна таблиця за участю ФК Чернiгiв: актуальні позиції, очки та статистика.')
const canonicalUrl = computed(() => new URL('/matches/table', requestUrl.origin).toString())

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
            <PageTitle :title="t('matches.table_matches')" wrapper-class="mx-auto text-left mb-0" />
            <!-- End Title -->
            <div class="max-w-5xl px-0 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto text-[var(--primary)]">

                <!-- Tabs -->
                <Tabs />
                <!-- End Tabs -->

                <div class="flex justify-between mb-4">
                    <!-- Season Toggle -->
                    <TournamentToggle v-model="tournament" class="hidden" />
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
                    <PageContent :content="item?.content" variant="post" />
                </div>
            </div>
        </div>
    </div>
</template>
