<template>
    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">
                    ФК Чернiгiв 1-1 Чорноморець
                </h2>
            </div>

            <!-- Gallery -->
            <div class="mx-auto">
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div class="space-y-2">
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover object-cover cursor-pointer group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out" src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1668906093328-99601a1aa584?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1668906093328-99601a1aa584?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1567016526105-22da7c13161a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1567016526105-22da7c13161a?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover object-cover cursor-pointer group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out" src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                    </div>

                    <div class="space-y-2">
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1668584054131-d5721c515211?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1668584054131-d5721c515211?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1664574654529-b60630f33fdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1664574654529-b60630f33fdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1668584054131-d5721c515211?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1668584054131-d5721c515211?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                    </div>

                    <div class="space-y-2">
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1542125387-c71274d94f0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1542125387-c71274d94f0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1542125387-c71274d94f0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1542125387-c71274d94f0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                    </div>

                    <div class="space-y-2">
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1668869713519-9bcbb0da7171?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1668869713519-9bcbb0da7171?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1668584054035-f5ba7d426401?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1668584054035-f5ba7d426401?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                        <button class="group cursor-pointer overflow-hidden" type="button" @click="openModal('https://images.unsplash.com/photo-1668584054035-f5ba7d426401?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')">
                            <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out w-full h-auto object-cover" src="https://images.unsplash.com/photo-1668584054035-f5ba7d426401?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80" alt="">
                        </button>
                    </div>

                </div>
            </div>
            <!-- /Gallery -->

            <!-- Modal (общая для всех картинок) -->
            <transition name="fade">
                <div v-if="showModal && currentSrc" class="fixed inset-0 z-80 flex items-center justify-center" @click.self="closeModal">
                    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>

                    <div class="relative z-10 max-w-[90vw] max-h-[90vh]">
                        <button
                            type="button"
                            class="cursor-pointer absolute top-4 right-4 inline-flex justify-center items-center size-9 bg-[var(--fg)] text-[var(--bg)] shadow hover:opacity-80"
                            aria-label="Close"
                            @click="closeModal"
                            >
                            ✕
                        </button>
                        <img :src="currentSrc" alt="Фото" class="block max-w-full max-h-[90vh] object-contain shadow-2xl" />
                    </div>
                </div>
            </transition>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref, onMounted, onBeforeUnmount } from 'vue'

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
