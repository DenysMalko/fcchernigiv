<script setup lang="ts">
import Sponsors from './Sponsors.vue';
import { useSiteSettings } from '#imports';
import { computed, onMounted, ref } from 'vue';

const { data: siteSettings, ready: siteSettingsReady } = useSiteSettings();
const { items: footerMenu, ready: footerMenuReady } = useMenu('Footer Menu');
const isMounted = ref(false)
const defaultCopyrights = 'ФК Чернiгiв © 2008 - 2025. Всі права захищені.'

if (import.meta.server) {
    await Promise.all([siteSettingsReady, footerMenuReady])
}

onMounted(() => {
    isMounted.value = true
})

const copyrightsText = computed(() => siteSettings.value?.copyrights ?? defaultCopyrights)
const footerMenuStable = computed(() => (isMounted.value ? footerMenu.value : []))
const instagramUrl = computed(() => (isMounted.value ? siteSettings.value?.socialLinkInstagram || '#' : '#'))
const facebookUrl = computed(() => (isMounted.value ? siteSettings.value?.socialLinkFacebook || '#' : '#'))
const youtubeUrl = computed(() => (isMounted.value ? siteSettings.value?.socialLinkYoutube || '#' : '#'))
</script>

<template>
    <!-- Sponsors -->
    <Sponsors />
    <!-- End Sponsors -->

    <!-- Footer -->
    <footer class="w-full mx-auto border-t border-[var(--border)] bg-[var(--bg)]">
        <div class="max-w-[96rem] w-full mx-auto p-4 md:p-6 lg:p-8">
            <!-- Grid -->
            <div class="block xl:grid grid-cols-1 xl:grid-cols-3 items-center gap-5 p-4 sm:p-0">

                <!-- Copyrights -->
                <div class="text-center xl:text-left mb-4 xl:mb-0">
                    <span class="flex-none text-sm font-semibold text-[var(--primary)] focus:outline-hidden"
                        :aria-label="copyrightsText || undefined">
                        {{ copyrightsText }}
                    </span>
                </div>
                <!-- End Copyrights -->

                <!-- Footer Menu -->
                <ul class="text-center mb-4 xl:mb-0">
                    <li v-for="item in footerMenuStable" :key="item.uri" role="status"
                        class="sm:inline-block relative mb-4 sm:mb-0 sm:pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 sm:before:content-['|'] before:text-[var(--primary)]">
                        <NuxtLink :to="`${item.uri}`"
                            class="inline-flex gap-x-2 text-sm text-[var(--primary)] hover:opacity-75 focus:opacity-75 transition-[opacity]">
                            {{ item.label }}
                        </NuxtLink>
                    </li>
                </ul>
                <!-- End Footer Menu -->

                <!-- Social Brands -->
                <div class="text-center xl:text-end mb-4 sm:mb-0">

                    <NuxtLink target="_blank" :to="instagramUrl"
                        class="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none"
                        aria-label="ФК Чернiгiв instagram">
                        <span class="inline-flex">
                            <Icon name="entypo-social:instagram" size="24" class="w-10 h-10 text-[var(--primary)]" />
                        </span>
                    </NuxtLink>

                    <NuxtLink target="_blank" :to="youtubeUrl"
                        class="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none"
                        aria-label="ФК Чернiгiв youtube">
                        <span class="inline-flex">
                            <Icon name="entypo-social:youtube" size="24" class="w-10 h-10 text-[var(--primary)]" />
                        </span>
                    </NuxtLink>

                    <NuxtLink target="_blank" :to="facebookUrl"
                        class="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none"
                        aria-label="ФК Чернiгiв facebook">
                        <span class="inline-flex">
                            <Icon name="entypo-social:facebook" size="24" class="w-10 h-10 text-[var(--primary)]" />
                        </span>
                    </NuxtLink>
                </div>
                <!-- End Social Brands -->

            </div>
            <!-- End Grid -->
        </div>
    </footer>
    <!-- End Footer -->

</template>
