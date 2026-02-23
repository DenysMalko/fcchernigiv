<script setup lang="ts">
import Menu from '~/components/layout/Menu.vue';
import ThemeToggle from '~/components/common/ThemeToggle.vue';
</script>

<template>
    <div id="header-sentinel" aria-hidden="true" class="h-px"></div>

    <header id="site-header"
        class="flex flex-wrap sm:justify-start sm:flex-nowrap z-50 w-full text-sm py-0 border-b border-[var(--border)] bg-[var(--header-bg)]">
        <nav
            class="max-w-[96rem] w-full mx-auto px-4 md:px-6 lg:px-8 [.is-sticky_&]:sm:py-0 transition-[padding] duration-300 ease-out">
            <div class="relative sm:flex sm:items-center sm:[&:has(.hs-dropdown:hover)]:shadow-xl transition-[box-shadow] duration-300 ease-out
                    sm:[&:has(.hs-dropdown:hover)]:shadow-xl
                    sm:[&:has(.hs-dropdown:hover)]:shadow-yellow-800/50
                    sm:dark:[&:has(.hs-dropdown:hover)]:shadow-zinc-800/50">

                <!-- LEFT cluster -->
                <div class="flex items-center gap-2 flex-none">
                    <div class="flex items-center justify-between w-full">
                        <NuxtLink to="/" class="flex-none font-bold text-lg text-[var(--primary)] py-2 sm:p-2"
                            aria-label="FC Chernigiv">
                            <img src="assets/images/logos/logo_black.svg" alt="FC Chernigiv"
                                class="w-[48px] lg:w-[96px] h-auto [.is-sticky_&]:sm:w-[42px] transition-[width] duration-300 ease-out" />
                        </NuxtLink>
                        <div class="sm:hidden flex">
                            <button type="button"
                                class="hs-collapse-toggle p-2 inline-flex justify-center items-center gap-x-2 rounded-lg border border-black bg-transparent text-black shadow-2xs hover:bg-gray-50 focus:outline-hidden focus:bg-transparent disabled:opacity-50 disabled:pointer-events-none dark:bg-transparent dark:hover:bg-white/10 dark:focus:bg-white/10"
                                id="hs-navbar-basic-usage-collapse" aria-expanded="false"
                                aria-controls="hs-navbar-basic-usage" aria-label="Toggle navigation"
                                data-hs-collapse="#hs-navbar-basic-usage">
                                <svg class="hs-collapse-open:hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg"
                                    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="3" x2="21" y1="6" y2="6" />
                                    <line x1="3" x2="21" y1="12" y2="12" />
                                    <line x1="3" x2="21" y1="18" y2="18" />
                                </svg>
                                <svg class="hs-collapse-open:block hidden shrink-0 size-4"
                                    xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                </svg>
                            </button>
                            <div class="sm:hidden">
                                <ThemeToggle />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- RIGHT cluster -->
                <div class="ml-auto flex items-center gap-2 lg:pr-2">
                    <Menu />
                    <!-- Partners -->
                    <div
                        class="partners hidden xl:inline-flex items-center gap-3 px-4 border-x border-black flex-none whitespace-nowrap">
                        <!-- StarLife logo -->
                        <img src="assets/images/logos/logo_star_life_black.svg" alt="Star Life"
                            class="h-8 md:h-10 w-auto max-w-full object-contain shrink-0" />
                        <!-- Collar logo -->
                        <img src="assets/images/logos/logo_collar_black.svg" alt="Star Life"
                            class="h-8 md:h-10 w-auto max-w-full object-contain shrink-0" />
                    </div>
                    <!-- Theme Switcher -->
                    <div class="color-switcher hidden sm:block">
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </nav>
    </header>

</template>
