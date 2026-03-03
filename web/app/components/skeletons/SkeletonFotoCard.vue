<template>
    <div role="status"
        class="flex items-center justify-center h-48 md:h-82 bg-[var(--skeleton)] rounded-base animate-pulse">
        <img class="my-4 max-w-24" src="assets/images/logos/logo_black.svg" alt="завантаження">
        <span class="sr-only">завантаження...</span>
    </div>
    <div class="h-6 bg-[var(--skeleton)] w-48 animate-pulse mt-4 md:mt-6 lg:mt-8"></div>
    <div class="flex justify-between mt-4 mb-4 md:mb-6 lg:mb-8">
        <div class="h-4 w-24 bg-[var(--skeleton)] animate-pulse"></div>
        <div class="h-4 w-24 bg-[var(--skeleton)] animate-pulse"></div>
    </div>
    <span class="sr-only">завантаження...</span>
</template>