<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useFotoBySlug } from '~/composables/useFotoBySlug'
import PageTitle from '~/components/common/PageTitle.vue'
import SkeletonGallery from '~/components/skeletons/SkeletonGallery.vue'

// Common logic
const route = useRoute()
const requestUrl = useRequestURL()
const slug = computed(() => String(route.params.slug || ''))

// Main data
const { item, fetching, error, ready } = useFotoBySlug(slug)
if (import.meta.server) {
    await ready
}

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

const galleryColumns = computed(() => {
    const columns: Array<typeof galleryImages.value> = [[], [], [], []]

    galleryImages.value.forEach((img, index) => {
        columns[index % 4]?.push(img)
    })

    return columns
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

// Page title
const pageTitle = computed(() => item.value?.title || 'FC Chernihiv')
const plainText = (value?: string | null) =>
    (value ?? '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
const seoDescription = computed(() => {
    const fromContent = plainText(item.value?.content)
    if (fromContent) return fromContent.slice(0, 180)
    return 'Фотогалерея ФК Чернiгiв'
})
const canonicalUrl = computed(() => new URL(`/media/foto/${slug.value}`, requestUrl.origin).toString())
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
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- STATE: loading -->
            <div v-if="fetching">
                <SkeletonGallery />
            </div>

            <!-- STATE: error -->
            <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
                :details="error?.message || ''" />

            <!-- Gallery -->
            <div v-else class="mx-auto">
                <!-- Title -->
                <PageTitle :title="item?.title" />

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div v-for="(column, columnIndex) in galleryColumns" :key="columnIndex" class="space-y-2">
                        <button v-for="(img, index) in column" :key="img.full || index"
                            class="group cursor-pointer overflow-hidden" type="button" @click="openModal(img.full)">
                            <NuxtImg class="group-hover:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover"
                                :src="img.thumb" :alt="img.alt || 'Фото'" sizes="(max-width: 640px) 50vw, 25vw"
                                loading="lazy" decoding="async" />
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
