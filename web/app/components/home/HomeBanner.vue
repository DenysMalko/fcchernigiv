<script setup lang="ts">
import { useHomeBanner } from '~/composables/useHomeBanner'

const appConfig = useAppConfig();
const homeBannerId = appConfig.wp.categories.homeBanner;
const { items, fetching, error } = useHomeBanner([homeBannerId], 1);
const plainExcerpt = computed(() =>
    (items.value?.excerpt ?? '').replace(/<[^>]*>/g, '').trim()
)
</script>

<template>
    <!-- Features -->
    <section id="donate" class="w-full mx-auto bg-[var(--header-bg)]">
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <!-- STATE: Loading -->
            <div v-if="fetching">
                <div class="md:grid md:grid-cols-2 md:items-center md:gap-12 xl:gap-32">

                    <div role="status"
                        class="flex items-center justify-center h-82 bg-[var(--skeleton)] rounded-base animate-pulse">
                        <img class="my-4" src="assets/images/logos/logo_black.svg" alt="loading">
                        <span class="sr-only">загрузка...</span>
                    </div>
                    <div class="mt-5 sm:mt-10 lg:mt-0">
                        <div class="space-y-6 sm:space-y-8">
                            <div class="space-y-2 md:space-y-4">
                                <div class="h-6 bg-[var(--skeleton)] w-48"></div>
                                <div class="h-3 w-24 bg-[var(--skeleton)] mb-2.5"></div>
                                <div class="h-3 w-48 bg-[var(--skeleton)] mb-2.5"></div>
                            </div>
                        </div>
                    </div>
                    <span class="sr-only">загрузка...</span>

                </div>
            </div>

            <!-- STATE: error -->
            <div v-else-if="error">Ошибка: {{ error.message }}</div>

            <!-- STATE: success -->
            <!-- Grid -->
            <div v-else class="md:grid md:grid-cols-2 md:items-center md:gap-12 xl:gap-32">
                <div>
                    <img :src="items?.featuredImage?.node?.sourceUrl" :alt="items?.featuredImage?.node?.altText" />
                </div>
                <!-- End Col -->

                <div class="mt-5 sm:mt-10 lg:mt-0">
                    <div class="space-y-6 sm:space-y-8">
                        <!-- Title -->
                        <div class="space-y-2 md:space-y-4">
                            <h2 class="font-bold text-3xl lg:text-4xl text-black">
                                {{ items?.title }}
                            </h2>
                            <p class="text-black">
                                {{ plainExcerpt }}
                            </p>
                        </div>
                        <!-- End Title -->
                        <div class="mt-2 sm:mt-4">
                            <NuxtLink :to="`/news/${items?.slug}`"
                                class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color)] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none">
                                Детальніше
                            </NuxtLink>
                        </div>
                    </div>
                </div>
                <!-- End Col -->
            </div>
            <!-- End Grid -->
        </div>
    </section>
    <!-- End Features -->
</template>