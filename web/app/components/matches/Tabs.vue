<script setup lang="ts">
import { useRoute } from 'vue-router';

const { t } = useI18nText()

const route = useRoute()
const slug = computed(() => String(route.path ?? ''))
</script>

<template>
    <div class="w-full">
        <div class="border-b border-[var(--primary)] px-0 md:px-4 mb-4">
            <nav class="flex gap-x-4 justify-between md:justify-center" aria-label="Tabs" role="tablist"
                aria-orientation="horizontal">
                <NuxtLink :to="`/matches/table`" :class="[
                    'hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none',
                    `${slug.includes('table') ? 'active' : ''}`
                ]" id="basic-tabs-item-1" aria-selected="true" data-hs-tab="#basic-tabs-1" aria-controls="basic-tabs-1"
                    role="tab">
                    {{ t('matches.table') }}
                </NuxtLink>
                <NuxtLink :to="`/matches/fixtures`" :class="[
                    'hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none',
                    `${slug.includes('fixtures') ? 'active' : ''}`
                ]" id="basic-tabs-item-2" aria-selected="true" data-hs-tab="#basic-tabs-2" aria-controls="basic-tabs-2"
                    role="tab">
                    {{ t('matches.calendar') }}
                </NuxtLink>
                <NuxtLink :to="`/matches/results`" :class="[
                    'hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none',
                    `${slug.includes('results') ? 'active' : ''}`
                ]" id="basic-tabs-item-3" aria-selected="true" data-hs-tab="#basic-tabs-3" aria-controls="basic-tabs-3"
                    role="tab">
                    {{ t('matches.results') }}
                </NuxtLink>
            </nav>
        </div>
    </div>
</template>