<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useFotoBySlug } from '~/composables/useFotoBySlug'

// Common logic
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { item, fetching, error } = useFotoBySlug(slug)

const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')

useHead({
    title: pageTitle
});

// Get gallery
const galleryImages = computed(() => {
    const html = item.value?.content
    if (!html) return []

    if (process.server) return []

    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')

    const gallery = doc.querySelector('.wp-block-gallery')
    if (!gallery) return []

    const imgs = gallery.querySelectorAll('img')

    return Array.from(imgs).map(img => ({
        full: img.getAttribute('src') || '',
        thumb: img.getAttribute('srcset')?.split(',')[0]?.split(' ')[0] || img.getAttribute('src') || '',
        alt: img.getAttribute('alt') || ''
    }))
})

const galleryGroups = computed(() => {
    const images = galleryImages.value
    const groups: typeof images[] = []

    let i = 0
    let take = 4

    while (i < images.length) {
        groups.push(images.slice(i, i + take))
        i += take
        take = take === 4 ? 3 : 4
    }

    return groups
})

// Modals
const showModal = ref(false)
const currentSrc = ref<string | null>(null)

function openModal(src: string) {
    currentSrc.value = src
    showModal.value = true
    document.documentElement.classList.add('overflow-hidden')
}

function closeModal() {
    showModal.value = false
    currentSrc.value = null
    document.documentElement.classList.remove('overflow-hidden')
}

function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape' && showModal.value) closeModal()
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
    <!-- STATE: loading / error -->
    <div v-if="fetching" class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
        Завантаження…
    </div>
    <div v-else-if="error" class="max-w-[96rem] w-full mx-auto p-4 md:px-6 lg:px-8 lg:py-10 text-[var(--primary)]">
        Помилка: {{ error.message }}
    </div>
    <div v-else
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">
                    {{ item?.title }}
                </h2>
            </div>

            <!-- Gallery -->
            <div class="mx-auto">
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div v-for="(group, gIndex) in galleryGroups" :key="gIndex" class="space-y-2">
                        <button v-for="(img, index) in group" :key="img.full || index"
                            class="group cursor-pointer overflow-hidden" type="button" @click="openModal(img.full)">
                            <img class="group-hover:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover"
                                :src="img.thumb" :alt="img.alt" />
                        </button>
                    </div>
                </div>
            </div>
            <!-- /Gallery -->

            <!-- Modal (общая для всех картинок) -->
            <transition name="fade">
                <div v-if="showModal && currentSrc" class="fixed inset-0 z-80 flex items-center justify-center"
                    @click.self="closeModal">
                    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>

                    <div class="relative z-10 max-w-[90vw] max-h-[90vh]">
                        <button type="button"
                            class="cursor-pointer absolute top-4 right-4 inline-flex justify-center items-center size-9 bg-[var(--fg)] text-[var(--bg)] shadow hover:opacity-80"
                            aria-label="Close" @click="closeModal">
                            ✕
                        </button>
                        <img :src="currentSrc" alt="Фото"
                            class="block max-w-full max-h-[90vh] object-contain shadow-2xl" />
                    </div>
                </div>
            </transition>
        </div>
    </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity .15s ease, transform .15s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(4px);
}
</style>
