<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { useSquadList } from '~/composables/useSquadList'
import PageTitle from '~/components/common/PageTitle.vue'
import SkeletonPlayerCard from '~/components/skeletons/SkeletonPlayerCard.vue'

const { t } = useI18nText()
const requestUrl = useRequestURL()

// Main data
const { items, fetching, error } = useSquadList()

// Split name
const splitName = (title: string) => {
    const parts = title.trim().split(/\s+/)
    return {
        first: parts[0] || '',
        last: parts.slice(1).join(' ')
    }
}

const pageTitle = computed(() => t('team.squad_title'))
const seoDescription = computed(() => 'Основний склад ФК Чернiгiв: гравці команди, позиції та профілі футболістів.')
const canonicalUrl = computed(() => new URL('/team/squad', requestUrl.origin).toString())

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
    <div class="text-[var(--primary)]">
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
            <div class="w-full text-left">
                <!-- Title -->
                <PageTitle :title="t('team.squad_title')" />
                <!-- End Title -->

                <!-- STATE: loading -->
                <div v-if="fetching" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                    <div v-for="value in 3" :key="value" role="status"
                        class="group flex flex-col focus:outline-hidden bg-[var(--skeleton)] rounded-base animate-pulse relative items-center">
                        <SkeletonPlayerCard />
                    </div>
                </div>

                <!-- STATE: error -->
                <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                    :details="error?.message || ''" />

                <!-- STATE: success -->
                <!-- Grid -->
                <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                    <!-- Card -->
                    <NuxtLink v-for="post in items" :key="post.id" :to="`/team/squad/${post.slug}`"
                        class="group flex flex-col focus:outline-hidden">
                        <div class="relative pt-[133%] overflow-hidden group">
                            <img class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                                :src="post.featuredImage?.node?.sourceUrl" :alt="post.featuredImage?.node?.altText" />
                        </div>

                        <div class="p-4 bg-[var(--header-bg)] flex justify-between">
                            <div>
                                <h4 class="text-md md:text-lg font-semibold text-black">{{ splitName(post.title).first
                                    }}</h4>
                                <h3 class="text-lg md:text-2xl font-semibold text-black">{{ splitName(post.title).last
                                    }}</h3>
                                <div class="flex mt-4 justify-between items-center">
                                    <p
                                        class="inline-flex items-center gap-x-1 text-sm text-black decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                        {{ post.player.playerPosition[0] }}
                                    </p>
                                </div>
                            </div>
                            <div class="text-2xl lg:text-4xl text-black">
                                <span
                                    class="bg-[var(--black)] text-[var(--btn-color-alt)] transform inline-block -skew-3 py-2 px-3 italic">
                                    {{ post.player.playerNumber }}
                                </span>
                            </div>
                        </div>
                    </NuxtLink>
                    <!-- End Card -->
                </div>
                <!-- End Grid -->
            </div>
        </div>
    </div>

</template>
