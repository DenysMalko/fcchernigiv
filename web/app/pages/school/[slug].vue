<template>
    <!-- Hero -->
    <div class="relative">
        <div class="
            h-80 md:h-[60dvh] 
            flex 
            flex-col 
            bg-[url('assets/images/title.jpg')] 
            bg-cover 
            bg-center 
            bg-no-repeat 
            before:content-[''] 
            before:absolute 
            before:inset-x-0 
            before:bottom-0
            before:h-1/2 
            before:bg-gradient-to-t 
            before:from-black/70 
            before:to-transparent
            before:pointer-events-none">
            <div class="z-1 mt-auto mx-auto max-w-[96rem] w-full p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
                <h1 class="bg-[var(--header-bg)] p-4 text-2xl font-bold md:text-4xl md:leading-tight text-black">
                    ФК Чернігів U-5
                </h1>
            </div>
        </div>
    </div>
    <!-- End Hero -->

    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Timeline -->
            <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                <!-- Content -->
                <div class="space-y-5 md:space-y-8 text-[var(--primary)]">
                    <h4 class="text-xl font-bold md:text-2xl md:leading-tight text-[var(--primary)]">
                        Тренерський штаб
                    </h4>
                    
                    <!-- Grid -->
                    <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div class="text-center">
                            <img class="w-full" src="assets/images/u19_1.jpg" alt="Avatar">
                            <div class="mt-2 sm:mt-4">
                                <h3 class="text-sm font-medium sm:text-base lg:text-lg mb-2">
                                    Денисенко Сергій
                                </h3>
                                <p class="text-xs sm:text-sm">
                                    Старший тренер
                                </p>
                            </div>
                        </div>
                        <!-- End Col -->

                        <div class="text-center">
                            <img class="w-full" src="assets/images/u19_1.jpg" alt="Avatar">
                            <div class="mt-2 sm:mt-4">
                                <h3 class="text-sm font-medium sm:text-base lg:text-lg mb-2">
                                    Ярмошенко Михайло
                                </h3>
                                <p class="text-xs sm:text-sm">
                                    Тренер
                                </p>
                            </div>
                        </div>
                        <!-- End Col -->
                    </div>
                    <!-- End Grid -->

                    <h4 class="text-xl font-bold md:text-2xl md:leading-tight text-[var(--primary)]">
                        Склад команди
                    </h4>                      
                    
                    <figure>
                        <img class="w-full object-cover" src="assets/images/u1.jpg" alt="Blog Image">
                        <figcaption class="mt-3 text-sm text-center">
                        Команда ФК Чернігів U-5
                        </figcaption>
                    </figure>

                    <!-- Table -->
        
                    <table class="min-w-full divide-y divide-[var(--border)]">
                        <thead class="bg-[var(--header-bg)]">
                            <tr>
                                
                                <th scope="col" class="px-6 py-3 text-start">
                                    <div class="flex items-center gap-x-2">
                                        <span class="text-xs font-semibold uppercase text-black">Гравець</span>
                                    </div>
                                </th>

                                <th scope="col" class="px-6 py-3 text-start">
                                    <div class="flex items-center gap-x-2">
                                        <span class="text-xs font-semibold uppercase text-black">Позиція</span>
                                    </div>
                                </th>

                                <th scope="col" class="px-6 py-3 text-start">
                                    <div class="flex items-center gap-x-2">
                                        <span class="text-xs font-semibold uppercase text-black">Рiк народження</span>
                                    </div>
                                </th>
                            </tr>
                        </thead>

                        <tbody class="divide-y divide-[var(--primary)] ">
                            <!-- Item -->
                            <tr>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Буренок Владислав</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Воротар</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">2007</span>
                                    </div>
                                </td>
                            </tr>
                            <!-- End Item -->
                            <!-- Item -->
                            <tr>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Ващенок Ігор</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Воротар</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">2006</span>
                                    </div>
                                </td>
                            </tr>
                            <!-- End Item -->
                                <!-- Item -->
                            <tr>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Герасименко Денис</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Воротар</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">2006</span>
                                    </div>
                                </td>
                            </tr>
                            <!-- End Item -->
                                <!-- Item -->
                            <tr>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Ващенок Ігор</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Воротар</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">2006</span>
                                    </div>
                                </td>
                            </tr>
                            <!-- End Item -->
                                <!-- Item -->
                            <tr>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Ващенок Ігор</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Воротар</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">2006</span>
                                    </div>
                                </td>
                            </tr>
                            <!-- End Item -->
                                <!-- Item -->
                            <tr>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Ващенок Ігор</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">Воротар</span>
                                    </div>
                                </td>
                                <td class="size-px whitespace-nowrap">
                                    <div class="px-6 py-2">
                                        <span class="text-sm text-[var(--primary)]">2006</span>
                                    </div>
                                </td>
                            </tr>
                            <!-- End Item -->
                        </tbody>
                    </table>
                </div>
                
            </div>
            <!-- End Timeline -->
        </div>
    </div>
</template>

<script setup lang="ts"></script>