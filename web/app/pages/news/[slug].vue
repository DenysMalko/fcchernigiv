<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePostBySlug } from '~/composables/usePostBySlug'

const route = useRoute()
const appConfig = useAppConfig()

const slug = computed(() => String(route.params.slug || ''))

const { item, fetching, error } = usePostBySlug(slug)

const newsId = appConfig.wp.categories.news
const isNews = computed(() => {
    const nodes = item.value?.categories?.nodes ?? []
    return nodes.some((cat) => cat.categoryId === newsId);
})

const formattedDate = computed(() => {
    const d = item.value?.date
    if (!d) return ''
    const dt = new Date(d)
    const dd = String(dt.getDate()).padStart(2, '0')
    const mm = String(dt.getMonth() + 1).padStart(2, '0')
    const yyyy = dt.getFullYear()
    return `${dd}.${mm}.${yyyy}`
})

const heroBg = computed(() => {
    const url = item.value?.featuredImage?.node?.sourceUrl
    return url ? `url(${url})` : `url(/assets/images/title.jpg)`
})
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
                        {{ item?.title || 'Пост не знайдено' }}
                    </h1>
                </div>
            </div>
        </div>
        <!-- END Hero -->

        <!-- Content -->
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10 article">
            <div class="w-full text-left">
                <!-- Blog Article -->
                <div class="max-w-5xl pt-6 lg:pt-10 pb-12 mx-auto">
                    <div class="max-w-4xl">
                        <!-- Avatar Media -->
                        <div v-if="formattedDate && isNews" class="flex justify-between items-center mb-6">
                            <div class="flex w-full sm:items-center gap-x-5 sm:gap-x-3">
                                <div class="grow">
                                    <div class="flex justify-between items-center gap-x-2">
                                        <div>
                                            <ul class="text-xs text-[var(--primary)]">
                                                <li
                                                    class="flex gap-2 items-center relative pe-6 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-2 before:-translate-y-1/2 before:size-1 before:bg-gray-300 before:rounded-full dark:text-[var(--primary)]">
                                                    <Icon name="material-symbols:calendar-clock-outline-sharp" size="24"
                                                        class="w-10 h-10 text-[var(--primary)]" />{{ formattedDate }}
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- END Avatar Media -->

                        <!-- Article Content -->
                        <div class="space-y-5 md:space-y-8 text-[var(--primary)]">
                            <!-- content из WP приходит HTML → показываем как HTML -->
                            <div v-if="item?.content" class="prose max-w-none" v-html="item.content"></div>

                            <div v-else class="text-[var(--primary)]">
                                Контент відсутній.
                            </div>
                        </div>
                        <!-- END Article Content -->
                    </div>
                </div>
                <!-- END Blog Article -->
            </div>
        </div>
        <!-- END Content -->
    </div>
</template>
