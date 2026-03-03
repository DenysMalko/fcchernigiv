<template>
    <div role="status" class="group shadow-xs animate-pulse flex flex-col">
        <div role="status"
            class="h-80 md:h-[60dvh] flex items-center justify-center bg-[var(--skeleton)] rounded-base animate-pulse">
            <img class="my-4 max-w-24" src="assets/images/logos/logo_black.svg" alt="завантаження">
            <span class="sr-only">завантаження...</span>
        </div>
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
            <div class="w-full text-left">
                <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto">
                    <div class="prose max-w-none">
                        <div class="h-4 bg-[var(--skeleton)] w-full mb-2 animate-pulse"></div>
                        <div class="h-4 bg-[var(--skeleton)] w-5/6 mb-2 animate-pulse"></div>
                        <div class="h-4 bg-[var(--skeleton)] w-full mb-2 animate-pulse"></div>
                        <div class="h-4 bg-[var(--skeleton)] w-5/6 mb-2 animate-pulse"></div>
                        <div class="h-4 bg-[var(--skeleton)] w-3/4 mb-2 animate-pulse"></div>
                        <div class="h-4 bg-[var(--skeleton)] w-4/5 mb-2 animate-pulse"></div>
                        <div class="h-4 bg-[var(--skeleton)] w-full animate-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
        <span class="sr-only">завантаження...</span>
    </div>
</template>