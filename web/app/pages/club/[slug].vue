<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePageByUri } from '~/composables/usePageByUri'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const uri = computed(() => (slug.value ? `/partners/${slug.value}/` : ''))
const { item, fetching, error } = usePageByUri(uri)

const heroBg = computed(() => {
    const url = item.value?.featuredImage?.node?.sourceUrl
    return url ? `url(${url})` : `url(/assets/images/title.jpg)`
})
const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')

useHead({
    title: pageTitle
});
</script>

<template>
    <!-- STATE: loading / error -->
    <div v-if="fetching" class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
        Завантаження…
    </div>
    <div v-else-if="error" class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
        Помилка: {{ error.message }}
    </div>

    <div v-else>
        <!-- Hero -->
        <div class="relative">
            <div class="
                h-80 md:h-[60dvh]
                flex
                flex-col
                bg-cover
                bg-center
                bg-no-repeat
                before:content-['']
                before:absolute
                before:inset-x-0
                before:bottom-0
                before:h-1/2
                before:bg-gradient-to-t
                before:from-black/70
                before:to-transparent
                before:pointer-events-none
                " :style="{ backgroundImage: heroBg }">
                <div class="z-1 mt-auto mx-auto max-w-[96rem] w-full p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
                    <h1 class="bg-[var(--header-bg)] p-4 text-2xl font-bold md:text-4xl md:leading-tight text-black">
                        {{ item?.title || 'Сторінку не знайдено' }}
                    </h1>
                </div>
            </div>
        </div>
        <!-- END Hero -->

        <!-- Content -->
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10 article">
            <div class="w-full text-left">

                <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                    <!-- content из WP приходит HTML → показываем как HTML -->
                    <div v-if="item?.content" class="prose max-w-none" v-html="item.content"></div>

                    <div v-else class="text-[var(--primary)]">
                        Контент відсутній.
                    </div>
                </div>
            </div>
        </div>
        <!-- END Content -->
    </div>
</template>
