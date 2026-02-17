<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useVideoList } from '~/composables/useVideoList'

// Common logic
const appConfig = useAppConfig();
const defaultVideoId = appConfig.wp.categories.video;
const { items, fetching, error } = useVideoList([defaultVideoId])

// Video actions
const showModal = ref(false)
const currentEmbed = ref<string | undefined>(undefined)
const iframeEl = ref<HTMLIFrameElement | null>(null)

const itemsWithVideo = computed(() =>
    (items.value ?? []).map((p) => ({
        ...p,
        youtubeEmbed: extractYouTubeEmbedFromHtml(p.content)
    }))
)

function extractYouTubeEmbedFromHtml(html?: string | null): string | undefined {
    if (!html || process.server) return undefined

    const doc = new DOMParser().parseFromString(html, 'text/html')

    const iframe =
        doc.querySelector('.wp-block-embed.is-provider-youtube iframe') ||
        doc.querySelector('iframe[src*="youtube.com/embed/"]') ||
        doc.querySelector('iframe[src*="youtu.be/"]')

    const src = iframe?.getAttribute('src') || undefined
    return src
}

function toYouTubeEmbed(url: string): string | undefined {
    try {
        const u = new URL(url)
        if (u.hostname.includes('youtube.com')) {
            const id = u.searchParams.get('v')
            if (id) {
                return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`
            }
        }

        if (u.hostname === 'youtu.be') {
            const id = u.pathname.slice(1)
            if (id) {
                return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`
            }
        }
    } catch { /* ignore */ }
    return undefined
}

function openModal(src: string) {
    const embed = toYouTubeEmbed(src)
    if (!embed) return
    currentEmbed.value = embed
    showModal.value = true
    document.documentElement.classList.add('overflow-hidden')
}

function openModalEmbed(embed?: string) {
    if (!embed) return
    const src = embed.includes('?')
        ? `${embed}&autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`
        : `${embed}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`

    currentEmbed.value = src
    showModal.value = true
    document.documentElement.classList.add('overflow-hidden')
}

function closeModal() {
    showModal.value = false
    if (iframeEl.value) iframeEl.value.src = 'about:blank'
    currentEmbed.value = undefined
    document.documentElement.classList.remove('overflow-hidden')
}

function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape' && showModal.value) closeModal()
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

useHead({
    title: 'Вiдео',
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Вiдео</h2>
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
                <button v-for="post in itemsWithVideo" :key="post.id"
                    class="group cursor-pointer overflow-hidden flex flex-col focus:outline-hidden mb-4 border-b border-[var(--primary)] pb-4 md:pb-6 lg:pb-8"
                    type="button" @click="openModalEmbed(post.youtubeEmbed)">
                    <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                        <img class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out"
                            :src="post.featuredImage?.node?.sourceUrl" :alt="post.featuredImage?.node?.altText">
                    </div>

                    <div class="mt-7">
                        <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">{{ post?.title }}
                        </h3>
                    </div>
                </button>
                <!-- End Card -->
            </div>

            <!-- Modal -->
            <transition name="fade">
                <div v-if="showModal" class="fixed inset-0 z-80 flex items-center justify-center"
                    @click.self="closeModal">
                    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>

                    <div class="relative z-10 w-[92vw] max-w-5xl">
                        <button type="button"
                            class="cursor-pointer absolute -top-12 right-0 inline-flex justify-center items-center size-9 bg-[var(--fg)] text-[var(--bg)] shadow hover:opacity-80"
                            aria-label="Close" @click="closeModal">
                            ✕
                        </button>

                        <div class="relative w-full pt-[56.25%] overflow-hidden shadow-2xl">
                            <iframe v-if="currentEmbed" class="absolute inset-0 w-full h-full" :src="currentEmbed"
                                title="YouTube video player" frameborder="0"
                                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen
                                ref="iframeEl"></iframe>
                        </div>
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