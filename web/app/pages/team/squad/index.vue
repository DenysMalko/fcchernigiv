<script setup lang="ts">
import { useSquadList } from '~/composables/useSquadList'

const { items, fetching, error } = useSquadList()

const splitName = (title: string) => {
    const parts = title.trim().split(/\s+/)
    return {
        first: parts[0] || '',
        last: parts.slice(1).join(' ')
    }
}

useHead({
    title: 'Склад команди',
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

    <div class="text-[var(--primary)]" v-else>
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
            <div class="w-full text-left">
                <!-- Title -->
                <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                    <h2 class="text-2xl md:text-4xl md:leading-tight text-[var(--primary)]">Склад</h2>
                </div>
                <!-- End Title -->
                <!-- Grid -->
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                    <!-- Card -->
                    <NuxtLink v-for="post in items" :to="`/team/squad/${post.slug}`"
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
                            <div class="text-2xl lg:text-4xl text-black">{{ post.player.playerNumber }}</div>
                        </div>
                    </NuxtLink>
                    <!-- End Card -->
                </div>
                <!-- End Grid -->
            </div>
        </div>
    </div>

</template>
