<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
const { data: siteSponsors, fetching, error, ready } = useSiteSponsors();
if (import.meta.server) {
    await ready
}

</script>

<template>
    <!-- STATE: Loading -->
    <div v-if="fetching" class="w-full mx-auto bg-[var(--header-bg)]">
        <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8">
            <div role="status" class="flex items-center justify-center h-24 rounded-base animate-pulse">
                <img class="my-4 max-w-24" src="assets/images/logos/logo_black.svg" alt="loading">
                <span class="sr-only">загрузка...</span>
            </div>
            <span class="sr-only">загрузка...</span>
        </div>
    </div>
    <!-- STATE: error -->
    <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'"
        :details="error?.message || ''" />

    <!-- STATE: success -->
    <section v-else class="w-full mx-auto bg-[var(--header-bg)]">
        <div v-html="siteSponsors?.content"
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8">
        </div>
    </section>
</template>
