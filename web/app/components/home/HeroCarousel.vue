<script setup lang="ts">
import { onMounted, watch, nextTick } from 'vue'
import { useHeroCarousel } from '#imports'

const appConfig = useAppConfig()
const heroId = appConfig.wp.categories.hero

// Main data
const { items, fetching, error } = useHeroCarousel([heroId], 3)

// Carousel 
const initCarousel = () => {
    if (!process.client) return

    const tryInit = () => {
        const anyWindow = window as any

        if (anyWindow.HSStaticMethods?.autoInit) {
            nextTick(() => {
                anyWindow.HSStaticMethods.autoInit()
            })
        } else {
            setTimeout(tryInit, 100)
        }
    }

    tryInit()
}

onMounted(() => {
    if (!fetching.value && items.value.length) {
        initCarousel()
    }
})

watch(
    () => ({ fetching: fetching.value, length: items.value.length }),
    ({ fetching, length }) => {
        if (!fetching && length) {
            initCarousel()
        }
    }
)
</script>

<template>
    <!-- STATE: loading -->
    <div class="text-white" v-if="fetching">
        <div role="status" class="group flex flex-col shadow-xs animate-pulse">
            <div role="status"
                class="flex items-center justify-center h-156 bg-[var(--skeleton)] rounded-base animate-pulse">
                <img class="my-4 max-w-24" src="assets/images/logos/logo_black.svg" alt="завантаження">
                <span class="sr-only">завантаження...</span>
            </div>
            <span class="sr-only">завантаження...</span>
        </div>
    </div>

    <!-- STATE: error -->
    <div class="text-white" v-else-if="error">помилка: {{ error.message }}</div>

    <!-- STATE: success -->
    <!-- Slider -->
    <section v-else id="hero" class="p-0">
        <div data-hs-carousel='{
        "loadingClasses": "opacity-0"
        }' class="relative">
            <div class="hs-carousel relative overflow-hidden w-full h-80 md:h-[calc(100vh-200px)]  bg-[var(--bg)]">
                <div
                    class="hs-carousel-body absolute top-0 bottom-0 start-0 flex flex-nowrap transition-transform duration-700 opacity-0">
                    <div v-for="post in items" :key="post.id" class="hs-carousel-slide">
                        <!-- Item -->
                        <div class="relative h-80 md:h-[calc(100vh-200px)] flex flex-col
                                    bg-cover bg-center bg-no-repeat
                                    before:content-[''] before:absolute before:inset-x-0 before:bottom-0
                                    before:h-1/2 before:bg-gradient-to-t before:from-black/70 before:to-transparent
                                    before:pointer-events-none" :style="post.featuredImage?.node?.sourceUrl
                                        ? { backgroundImage: `url(${post.featuredImage.node.sourceUrl})` }
                                        : {}">
                            <div
                                class="z-[1] max-w-[96rem] w-full mx-auto mt-auto w-2/3 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
                                <div class="bg-[var(--header-bg)] p-4 sm:p-6 lg:p-8">
                                    <span v-for="tag in (post.tags?.nodes || [])" :key="tag.name"
                                        class="block text-black text-xs md:text-base">
                                        {{ tag.name }}
                                    </span>
                                    <span class="block text-black text-sm text-2xl md:text-3xl">{{ post.title }}</span>
                                    <div class="mt-2 sm:mt-4">
                                        <NuxtLink :to="`/news/${post.slug}`"
                                            class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color))] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none">
                                            Читати новину
                                        </NuxtLink>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- End Item -->
                    </div>
                </div>
            </div>

            <!-- Arrows -->
            <button type="button"
                class="hs-carousel-prev hs-carousel-disabled:opacity-50 cursor-pointer disabled:pointer-events-none absolute inset-y-0 start-0 inline-flex justify-center items-center w-12 h-full text-black hover:bg-black/20 focus:outline-hidden focus:bg-white/20">
                <span class="text-2xl" aria-hidden="true">
                    <svg class="shrink-0 size-3.5 md:size-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                        fill="currentColor" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z">
                        </path>
                    </svg>
                </span>
                <span class="sr-only">Попередній слайд</span>
            </button>

            <button type="button"
                class="hs-carousel-next hs-carousel-disabled:opacity-50 cursor-pointer disabled:pointer-events-none absolute inset-y-0 end-0 inline-flex justify-center items-center w-12 h-full text-black hover:bg-black/20 focus:outline-hidden focus:bg-white/20">
                <span class="sr-only">Наступний слайд</span>
                <span class="text-2xl" aria-hidden="true">
                    <svg class="shrink-0 size-3.5 md:size-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                        fill="currentColor" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z">
                        </path>
                    </svg>
                </span>
            </button>
            <!-- End Arrows -->
        </div>
    </section>
    <!-- End Slider -->
</template>