<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router';
import { useDateFormat } from '#imports';
import { useFotoList } from '~/composables/useFotoList'

const appConfig = useAppConfig();
const route = useRoute();

const defaultFotoId = appConfig.wp.categories.foto;

const categoryIn = computed<number[]>(() => {
    const raw = route.query.catId
    const key = String(Array.isArray(raw) ? raw[0] : raw || '').trim()

    const id = (appConfig.wp.categories as Record<string, number | undefined>)[key]

    return typeof id === 'number' ? [id] : [defaultFotoId]
})

const { items, fetching, error } = useFotoList(categoryIn)

useHead({
    title: 'Фото',
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Фото</h2>
            </div>
            <!-- End Title -->

            <!-- STATE: loading / error -->
            <div v-if="fetching"
                class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
                Завантаження…
            </div>
            <div v-else-if="error"
                class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
                Помилка: {{ error.message }}
            </div>

            <!-- Grid -->
            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Card -->
                <NuxtLink v-for="post in items" :to="`foto/${post.slug}`"
                    class="group flex flex-col focus:outline-hidden mb-4 border-b border-[var(--primary)] pb-4 md:pb-6 lg:pb-8"
                    href="/media/foto/gallery-1">
                    <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                        <img class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                            :src="post.featuredImage?.node?.sourceUrl" alt="Blog Image">
                    </div>

                    <div class="mt-7">
                        <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">{{ post.title }}
                        </h3>
                        <div class="flex mt-4 justify-between items-center">
                            <p
                                class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                Фотозвiт
                                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </p>
                            <p class="text-sm text-[var(--primary)]">{{ useDateFormat(post.date, 'DD.MM.YYYY') }}</p>
                        </div>
                    </div>
                </NuxtLink>
                <!-- End Card -->
            </div>
        </div>
    </div>
</template>
