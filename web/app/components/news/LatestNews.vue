<script setup lang="ts">
    import { useLatestNews } from '~/composables/useLatestNews'
    import { useDateFormat } from '#imports';

    const appConfig = useAppConfig();
    const newsId = appConfig.wp.categories.news;
    const heroId = appConfig.wp.categories.hero;
    const { items, fetching, error } = useLatestNews([newsId], [heroId], 3)
</script>

<template>
    <section id="latest-news">
        <!-- Card Blog -->
        <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <div class="w-full text-left">
                <!-- Title -->
                <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                    <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Останнi новини</h2>
                </div>
                <!-- End Title -->

                <!-- STATE: Loading -->
                <div v-if="fetching">
                    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                        <div v-for="value in 3" role="status" class="group flex flex-col shadow-xs animate-pulse">
                            <div role="status" class="flex items-center justify-center h-82 bg-[var(--skeleton)] rounded-base animate-pulse">
                                <svg class="w-11 h-11 text-fg-disabled" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linejoin="round" stroke-width="2" d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"/></svg>
                                <span class="sr-only">загрузка...</span>
                            </div>
                            <div class="h-6 bg-[var(--skeleton)] w-full mt-4 md:mt-6 lg:mt-8 mb-2"></div>
                            <div class="h-6 bg-[var(--skeleton)] w-48"></div>
                            <div class="flex justify-between mt-4">
                                <div class="h-3 w-24 bg-[var(--skeleton)] mb-2.5"></div>
                                <div class="h-3 w-24 bg-[var(--skeleton)] mb-2.5"></div>
                            </div>
                            <span class="sr-only">загрузка...</span>
                        </div>
                    </div>
                </div>

                <!-- STATE: error -->
                <div v-else-if="error">Ошибка: {{ error.message }}</div>
                
                <!-- STATE: success -->
                <!-- Grid -->
                <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                    <div v-for="post in items" :key="post.id" class="group flex flex-col focus:outline-hidden">
                        <!-- Card -->
                        <NuxtLink :to="`/news/${post.slug}`" class="focus:outline-hidden">
                            <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                                <img 
                                    class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out" 
                                    :src="post.featuredImage?.node?.sourceUrl" 
                                    :alt="post.featuredImage?.node?.altText"
                                />
                            </div>

                            <div class="mt-4 md:mt-6 lg:mt-8">
                                <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">
                                    {{ post.title }}
                                </h3>
                                <div class="flex mt-4 justify-between items-center">
                                    <p class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                        Читати новину
                                        <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                    </p>
                                    <p class="text-sm text-[var(--primary)]">{{ useDateFormat(post.date, 'DD.MM.YYYY') }}</p>
                                </div>
                            </div>
                        </NuxtLink>
                        <!-- End Card -->
                    </div>
                </div>
                <!-- End Grid -->
            </div>
            <!-- End Card Blog -->
        </div>
    </section>
</template>