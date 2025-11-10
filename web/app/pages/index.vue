<template>
    <section class="space-y-6 main-container">
        <!-- Project Dropdown -->
        <div class="inline-flex justify-center w-full">
            <div class="hs-dropdown relative [--strategy:absolute] [--placement:bottom-left] inline-flex">
                <!-- Project Button -->
                <button id="hs-pro-anpjdi" type="button" class="py-1 px-2 min-h-8 flex items-center gap-x-1 font-medium text-sm text-gray-800 rounded-lg hover:bg-gray-200 focus:outline-hidden focus:bg-gray-200 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800" aria-haspopup="menu" aria-expanded="false" aria-label="Dropdown">
                <img class="shrink-0 size-6 rounded-full object-cover me-1" src="../assets/img/logo/hs.png" alt="Logo">
                Htmlstream
                <svg class="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
                </button>
                <!-- End Project Button -->

                <!-- Dropdown -->
                <div class="hs-dropdown-menu hs-dropdown-open:opacity-100 w-65 transition-[opacity,margin] duration opacity-0 hidden z-20 bg-white border border-gray-200 rounded-xl shadow-xl dark:bg-neutral-900 dark:border-neutral-700" role="menu" aria-orientation="vertical" aria-labelledby="hs-pro-anpjdi">
                <div class="p-1">
                    <span class="block pt-2 pb-2 ps-2.5 text-sm text-gray-500 dark:text-neutral-500">
                    Projects (2)
                    </span>

                    <div class="flex flex-col gap-y-1">
                    <!-- Item -->
                    <label for="hs-pro-anpjdi1" class="py-2 px-2.5 group flex justify-start items-center gap-x-3 rounded-lg cursor-pointer text-[13px] text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800">
                        <input type="radio" class="hidden" id="hs-pro-anpjdi1" name="hs-pro-anpjdi" checked>
                        <svg class="shrink-0 size-4 opacity-0 group-has-checked:opacity-100" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                        <span class="grow">
                        <span class="block text-sm font-medium text-gray-800 dark:text-neutral-200">
                            Htmlstream
                        </span>
                        </span>
                        <img class="shrink-0 size-5 rounded-full object-cover" src="../assets/img/logo/hs.png" alt="Logo">
                    </label>
                    <!-- End Item -->

                    <!-- Item -->
                    <label for="hs-pro-anpjdi2" class="py-2 px-2.5 group flex justify-start items-center gap-x-3 rounded-lg cursor-pointer text-[13px] text-gray-800 hover:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800">
                        <input type="radio" class="hidden" id="hs-pro-anpjdi2" name="hs-pro-anpjdi">
                        <svg class="shrink-0 size-4 opacity-0 group-has-checked:opacity-100" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                        <span class="grow">
                        <span class="block text-sm font-medium text-gray-800 dark:text-neutral-200">
                            Bloomark
                        </span>
                        </span>
                        <img class="shrink-0 size-5 rounded-full object-cover" src="../assets/img/logo/logo-short.png" alt="Logo">
                    </label>
                    <!-- End Item -->
                    </div>
                </div>

                <div class="p-1 border-t border-gray-200 dark:border-neutral-700">
                    <button type="button" class="group w-full flex items-center gap-x-3 py-2 px-2.5 rounded-lg text-sm text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800">
                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
                    Add project
                    </button>

                    <button type="button" class="w-full flex items-center gap-x-3 py-2 px-2.5 rounded-lg text-sm text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800">
                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
                    Manage projects
                    </button>
                </div>
                </div>
                <!-- End Dropdown -->
            </div>
        </div>
        <!-- End Project Dropdown -->


        <!-- Masonry Cards -->
        <div class="max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
            <!-- Grid -->
            <div class="grid sm:grid-cols-12 gap-6">
                <div class="sm:self-end col-span-12 sm:col-span-7 md:col-span-8 lg:col-span-5 lg:col-start-3">
                <!-- Card -->
                <a class="group relative block rounded-xl overflow-hidden focus:outline-hidden" href="#">
                    <div class="aspect-w-12 aspect-h-7 sm:aspect-none rounded-xl overflow-hidden">
                    <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out rounded-xl w-full object-cover" src="https://images.unsplash.com/photo-1606868306217-dbf5046868d2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Masonry Cards Image">
                    </div>
                    <div class="absolute bottom-0 start-0 end-0 p-2 sm:p-4">
                    <div class="text-sm font-semibold text-gray-800 rounded-lg bg-white p-4 md:text-xl dark:bg-neutral-800 dark:text-neutral-200">
                        Workplace personalities
                    </div>
                    </div>
                </a>
                <!-- End Card -->
                </div>
                <!-- End Col -->

                <div class="sm:self-end col-span-12 sm:col-span-5 md:col-span-4 lg:col-span-3">
                <!-- Card -->
                <a class="group relative block rounded-xl overflow-hidden focus:outline-hidden" href="#">
                    <div class="aspect-w-12 aspect-h-7 sm:aspect-none rounded-xl overflow-hidden">
                    <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out rounded-xl w-full object-cover" src="https://images.unsplash.com/photo-1605629921711-2f6b00c6bbf4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Masonry Cards Image">
                    </div>
                    <div class="absolute bottom-0 start-0 end-0 p-2 sm:p-4">
                    <div class="text-sm font-semibold text-gray-800 rounded-lg bg-white p-4 md:text-xl dark:bg-neutral-800 dark:text-neutral-200">
                        Women in engineering
                    </div>
                    </div>
                </a>
                <!-- End Card -->
                </div>
                <!-- End Col -->

                <div class="col-span-12 md:col-span-4">
                <!-- Card -->
                <a class="group relative block rounded-xl overflow-hidden focus:outline-hidden" href="#">
                    <div class="aspect-w-12 aspect-h-7 sm:aspect-none rounded-xl overflow-hidden">
                    <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out rounded-xl w-full object-cover" src="https://images.unsplash.com/photo-1606836576983-8b458e75221d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Masonry Cards Image">
                    </div>
                    <div class="absolute bottom-0 start-0 end-0 p-2 sm:p-4">
                    <div class="text-sm font-semibold text-gray-800 rounded-lg bg-white p-4 md:text-xl dark:bg-neutral-800 dark:text-neutral-200">
                        Pride 2021
                    </div>
                    </div>
                </a>
                <!-- End Card -->
                </div>
                <!-- End Col -->

                <div class="col-span-12 sm:col-span-6 md:col-span-4">
                <!-- Card -->
                <a class="group relative block rounded-xl overflow-hidden focus:outline-hidden" href="#">
                    <div class="aspect-w-12 aspect-h-7 sm:aspect-none rounded-xl overflow-hidden">
                    <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out rounded-xl w-full object-cover" src="https://images.unsplash.com/photo-1598929438701-ef29ab0bb61a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Masonry Cards Image">
                    </div>
                    <div class="absolute bottom-0 start-0 end-0 p-2 sm:p-4">
                    <div class="text-sm font-semibold text-gray-800 rounded-lg bg-white p-4 md:text-xl dark:bg-neutral-800 dark:text-neutral-200">
                        Data at Preline
                    </div>
                    </div>
                </a>
                <!-- End Card -->
                </div>
                <!-- End Col -->

                <div class="col-span-12 sm:col-span-6 md:col-span-4">
                <!-- Card -->
                <a class="group relative block rounded-xl overflow-hidden focus:outline-hidden" href="#">
                    <div class="aspect-w-12 aspect-h-7 sm:aspect-none rounded-xl overflow-hidden">
                    <img class="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out rounded-xl w-full object-cover" src="https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Masonry Cards Image">
                    </div>
                    <div class="absolute bottom-0 start-0 end-0 p-2 sm:p-4">
                    <div class="text-sm font-semibold text-gray-800 rounded-lg bg-white p-4 md:text-xl dark:bg-neutral-800 dark:text-neutral-200">
                        Empowered management
                    </div>
                    </div>
                </a>
                <!-- End Card -->
                </div>
                <!-- End Col -->
            </div>
            <!-- End Grid -->
        </div>
        <!-- End Masonry Cards -->
    </section>
</template>

<script setup lang="ts"></script>

