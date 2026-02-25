<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { useSquadBySlug } from '~/composables/useSquadBySlug'
import { useRoute } from 'vue-router'
import { useDateFormat } from '#imports';
import PageTitlePlayer from '~/components/common/PageTitlePlayer.vue';
import PageContent from '~/components/common/PageContent.vue'
import SkeletonUnitCard from '~/components/skeletons/SkeletonUnitCard.vue'

const route = useRoute()
const requestUrl = useRequestURL()
const slug = computed(() => String(route.params.slug || ''))

// Main data
const { item, fetching, error, ready } = useSquadBySlug(slug)
if (import.meta.server) {
    await ready
}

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
    return 'Профіль гравця ФК Чернiгiв'
})
const canonicalUrl = computed(() => new URL(`/team/squad/${slug.value}`, requestUrl.origin).toString())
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
    <div class="text-[var(--primary)]">
        <!-- STATE: loading -->
        <div v-if="fetching"
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
            <SkeletonUnitCard />
        </div>

        <!-- STATE: error -->
        <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
            :details="error?.message || ''" />

        <!-- STATE: success -->
        <div v-else
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
            <div class="w-full text-left">
                <!-- Title -->

                <PageTitlePlayer>
                    <span>{{ item?.title }}</span>
                    <span class="mx-2">-</span>
                    <span
                        class="bg-[var(--yellow)] text-[var(--black)] px-2 py-1 italic -skew-3 transform inline-block">
                        <span class="skew-3 transform inline-block">{{ item?.player?.playerNumber }}</span>
                    </span>
                </PageTitlePlayer>
                <!-- End Title -->

                <!-- Blog Article -->
                <div class="max-w-5xl pt-6 lg:pt-10 pb-12 mx-auto">
                    <div class="max-w-4xl">
                        <div class="grid md:grid-cols-2 gap-4 md:gap-8 xl:gap-20 md:items-top mb-4 md:mb-6 lg:mb-8">
                            <!-- Foto -->
                            <div>
                                <img class="w-full" :src="item?.featuredImage?.node?.sourceUrl"
                                    :alt="item?.featuredImage?.node?.altText" />
                            </div>

                            <!-- Stat -->
                            <div class="relative ms-4">
                                <div class="flex flex-col gap-y-1 mb-6">
                                    <span class="text-[13px] text-[var(--primary)]">Дата народження:</span>
                                    <div class="flex items-end gap-x-1.5">
                                        <Icon name="mingcute:birthday-2-fill" size="24"
                                            class="w-10 h-10 text-[var(--primary)]" />
                                        <span
                                            class="bg-[var(--yellow)] text-[var(--black)] font-medium text-sm -skew-3 px-2">
                                            <span class="transform skew-3 inline-block">
                                                {{ useDateFormat(item?.player.playerBirthday, 'DD.MM.YYYY') }}
                                            </span>
                                        </span>
                                    </div>
                                </div>
                                <!-- End Item -->

                                <div class="flex flex-col gap-y-1 mb-6">
                                    <span class="text-[13px] text-[var(--primary)]">Місто народження:</span>
                                    <div class="flex items-end gap-x-1.5">
                                        <Icon name="material-symbols:location-on" size="24"
                                            class="w-10 h-10 text-[var(--primary)]" />
                                        <span class="font-medium text-sm text-[var(--primary)]">
                                            {{ item?.player.playerPlace }}
                                        </span>
                                    </div>
                                </div>
                                <!-- End Item -->

                                <div class="flex flex-col gap-y-1 mb-6">
                                    <span class="text-[13px] text-[var(--primary)]">Позиція:</span>
                                    <div class="flex items-end gap-x-1.5">
                                        <Icon name="icon-park-outline:user-positioning" size="24"
                                            class="w-10 h-10 text-[var(--primary)]" />
                                        <span class="font-medium text-sm text-[var(--primary)]">
                                            {{ item?.player.playerPosition[0] }}
                                        </span>
                                    </div>
                                </div>
                                <!-- End Item -->

                                <div class="flex flex-col gap-y-1 mb-6">
                                    <span class="text-[13px] text-[var(--primary)]">В клубі:</span>
                                    <div class="flex items-end gap-x-1.5">
                                        <Icon name="material-symbols:calendar-month-sharp" size="24"
                                            class="w-10 h-10 text-[var(--primary)]" />
                                        <span class="font-medium text-sm text-[var(--primary)]">
                                            {{ item?.player.playerInClub }}
                                        </span>
                                    </div>
                                </div>
                                <!-- End Item -->
                            </div>
                        </div>

                        <!-- Content -->
                        <PageContent :content="item?.content" variant="post" />
                        <!-- End Content -->
                    </div>
                </div>
                <!-- End Blog Article -->

                <!-- Grid -->
            </div>
        </div>
    </div>

</template>
