<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePageByUri } from '~/composables/usePageByUri'
import PageHero from '~/components/common/PageHero.vue'
import PageContent from '~/components/common/PageContent.vue'
import SkeletonPageHero from '~/components/skeletons/SkeletonPageHero.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const uri = computed(() => (slug.value ? `/partners/${slug.value}/` : ''))

// Main data
const { item, fetching, error } = usePageByUri(uri)

// Page hero
const heroBg = computed(() => {
    const url = item.value?.featuredImage?.node?.sourceUrl
    return url ? `url(${url})` : `url(/assets/images/title.jpg)`
})

// Page title
const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')
useHead({
    title: pageTitle
});
</script>

<template>
    <!-- STATE: loading -->
    <div v-if="fetching">
        <SkeletonPageHero />
    </div>

    <!-- STATE: error -->
    <div v-else-if="error" class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
        помилка: {{ error.message }}
    </div>

    <!-- STATE: success -->
    <div v-else>
        <!-- Page Hero -->
        <PageHero :background-image="heroBg" :title="item?.title" />

        <!-- Content -->
        <PageContent :content="item?.content" />
        <!-- End Content -->
    </div>
</template>
