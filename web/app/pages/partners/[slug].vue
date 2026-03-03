<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePageByUri } from '~/composables/usePageByUri'
import PageHero from '~/components/common/PageHero.vue'
import PageContent from '~/components/common/PageContent.vue'
import SkeletonPageHero from '~/components/skeletons/SkeletonPageHero.vue'
import titleFallback from '@/assets/images/title.jpg'

const route = useRoute()
const requestUrl = useRequestURL()
const slug = computed(() => String(route.params.slug || ''))
const uri = computed(() => (slug.value ? `/partners/${slug.value}/` : ''))

// Main data
const { item, fetching, error, ready } = usePageByUri(uri)
if (import.meta.server) {
    await ready
}

// Page hero
const heroBg = computed(() => {
    const url = item.value?.featuredImage?.node?.sourceUrl
    return url ? `url(${url})` : `url(${titleFallback})`
})

const plainText = (value?: string | null) =>
    (value ?? '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()

const seoDescription = computed(() => {
    const fromContent = plainText(item.value?.content)
    if (fromContent) return fromContent.slice(0, 180)
    return 'Сторінка ФК Чернiгiв'
})

const canonicalUrl = computed(() => new URL(`/partners/${slug.value}`, requestUrl.origin).toString())

watch([fetching, error, item], ([isFetching, currentError, currentItem]) => {
    if (!isFetching && !currentError && !currentItem) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Сторінку не знайдено'
        })
    }
}, { immediate: true })

const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')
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
})
</script>

<template>
    <!-- STATE: loading -->
    <div v-if="fetching">
        <SkeletonPageHero />
    </div>

    <!-- STATE: error -->
    <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
        :details="error?.message || ''" />

    <!-- STATE: success -->
    <div v-else>
        <!-- Page Hero -->
        <PageHero :background-image="heroBg" :title="item?.title" />

        <!-- Content -->
        <PageContent :content="item?.content" />
        <!-- End Content -->
    </div>
</template>
