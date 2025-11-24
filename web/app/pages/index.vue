<template>
    <!-- Hero Carousel -->
    <!-- Slider -->
    <section id="hero" class="p-0">
        <div data-hs-carousel='{
        "loadingClasses": "opacity-0"
        }' class="relative">
            <div class="hs-carousel relative overflow-hidden w-full h-80 md:h-[calc(100vh-200px)]  bg-gray-100">
                <div class="hs-carousel-body absolute top-0 bottom-0 start-0 flex flex-nowrap transition-transform duration-700 opacity-0">
                    <!-- Item -->
                    <div class="hs-carousel-slide">
                        <div class="relative h-80 md:h-[calc(100vh-200px)] flex flex-col
                        bg-[url('assets/images/hero1.jpg')] bg-cover bg-center bg-no-repeat
                        before:content-[''] before:absolute before:inset-x-0 before:bottom-0
                        before:h-1/2 before:bg-gradient-to-t before:from-black/70 before:to-transparent
                        before:pointer-events-none">
                            <div class="z-[1] max-w-[96rem] w-full mx-auto mt-auto w-2/3 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
                                <div class="bg-[var(--header-bg)] p-4 sm:p-6 lg:p-8">
                                    <span class="block text-black text-xs md:text-base">Команда</span>
                                    <span class="block text-black text-sm md:text-xl">ЄГОР КАРТУШОВ ПРОДОВЖИВ УГОДУ З ФК ЧЕРНІГІВ ЩЕ НА ОДИН РІК</span>
                                    <div class="mt-2 sm:mt-4">
                                        <a class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color))] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none" href="#">
                                            Читати новину
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- End Item -->

                    <!-- Item -->
                    <div class="hs-carousel-slide">
                    <div class="relative h-80 md:h-[calc(100vh-200px)] flex flex-col
                    bg-[url('assets/images/hero2.jpg')] bg-cover bg-center bg-no-repeat
                    before:content-[''] before:absolute before:inset-x-0 before:bottom-0
                    before:h-1/2 before:bg-gradient-to-t before:from-black/70 before:to-transparent
                    before:pointer-events-none">
                        <div class="z-[1] max-w-[96rem] w-full mx-auto mt-auto w-2/3 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
                            <div class="bg-[var(--header-bg)] p-4 sm:p-6 lg:p-8">
                                <span class="block text-black text-xs md:text-base">U-19</span>
                                <span class="block text-black text-sm md:text-xl">ЯСКРАВА ПЕРЕМОГА ФК ЧЕРНІГІВ (U-19) У БІЛІЙ ЦЕРКВІ</span>
                                <div class="mt-2 sm:mt-4">
                                    <a class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color))] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none" href="#">
                                    Читати новину
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                    <!-- End Item -->
        
                    <!-- Item -->
                    <div class="hs-carousel-slide">
                    <div class="relative h-80 md:h-[calc(100vh-200px)] flex flex-col
                    bg-[url('assets/images/hero3.png')] bg-cover bg-center bg-no-repeat
                    before:content-[''] before:absolute before:inset-x-0 before:bottom-0
                    before:h-1/2 before:bg-gradient-to-t before:from-black/70 before:to-transparent
                    before:pointer-events-none">
                        <div class="z-[1] max-w-[96rem] w-full mx-auto mt-auto w-2/3 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
                            <div class="bg-[var(--header-bg)] p-4 sm:p-6 lg:p-8">
                                <span class="block text-black text-xs md:text-base">Перша лiга</span>
                                <span class="block text-black text-sm md:text-xl">ШАЛФЄЄВ: "ДЛЯ НАС ЦЕ ПОЗИТИВНИЙ РЕЗУЛЬТАТ"</span>
                                <div class="mt-2 sm:mt-4">
                                    <a class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color))] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none" href="#">
                                    Читати новину
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                    <!-- End Item -->
                </div>
            </div>

            <!-- Arrows -->
            <button type="button" class="hs-carousel-prev hs-carousel-disabled:opacity-50 cursor-pointer disabled:pointer-events-none absolute inset-y-0 start-0 inline-flex justify-center items-center w-12 h-full text-black hover:bg-black/20 focus:outline-hidden focus:bg-white/20">
            <span class="text-2xl" aria-hidden="true">
                <svg class="shrink-0 size-3.5 md:size-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"></path>
                </svg>
            </span>
            <span class="sr-only">Previous</span>
            </button>

            <button type="button" class="hs-carousel-next hs-carousel-disabled:opacity-50 cursor-pointer disabled:pointer-events-none absolute inset-y-0 end-0 inline-flex justify-center items-center w-12 h-full text-black hover:bg-black/20 focus:outline-hidden focus:bg-white/20">
            <span class="sr-only">Next</span>
            <span class="text-2xl" aria-hidden="true">
                <svg class="shrink-0 size-3.5 md:size-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"></path>
                </svg>
            </span>
            </button>
            <!-- End Arrows -->
        </div>
    </section>
    <!-- End Slider -->
    <!-- End Hero Carousel -->

    <!-- Latest News -->
    <section id="latest-news">
        <!-- Card Blog -->
        <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <div class="w-full text-left">
                <!-- Title -->
                <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                    <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Останнi новини</h2>
                </div>
                <!-- End Title -->

                <!-- Grid -->
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- Card -->
                    <a class="group flex flex-col focus:outline-hidden" href="#">
                        <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                            <img class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out" src="https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Blog Image">
                        </div>

                        <div class="mt-7">
                            <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">Чорний: "Одне очко на виїзді з таким суперником - позитивний результат"</h3>
                            <div class="flex mt-4 justify-between items-center">
                                <p class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                    Читати новину
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                </p>
                                <p class="text-sm text-[var(--primary)]">12.12.2025</p>
                            </div>
                        </div>
                    </a>
                    <!-- End Card -->

                    <!-- Card -->
                    <a class="group flex flex-col focus:outline-hidden" href="#">
                        <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                            <img class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out" src="https://images.unsplash.com/photo-1542125387-c71274d94f0a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Blog Image">
                        </div>

                        <div class="mt-7">
                            <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">ФК Чернiгiв розійшовся миром з Лівим берегом</h3>
                            <div class="flex mt-4 justify-between items-center">
                                <p class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                    Читати новину
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                </p>
                                <p class="text-sm text-[var(--primary)]">12.12.2025</p>
                            </div>
                        </div>
                    </a>
                    <!-- End Card -->

                    <!-- Card -->
                    <a class="group flex flex-col focus:outline-hidden" href="#">
                        <div class="relative pt-[50%] sm:pt-[70%] overflow-hidden">
                            <img class="size-full absolute top-0 start-0 object-cover group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out" src="https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&q=80" alt="Blog Image">
                        </div>

                        <div class="mt-7">
                            <h3 class="text-lg md:text-xl font-semibold text-[var(--primary)]">Чотири дербі для ФК Чернiгiв в перенесених матчах 1-го туру НЛМ</h3>
                            <div class="flex mt-4 justify-between items-center">
                                <p class="inline-flex items-center gap-x-1 text-sm text-[var(--primary)] decoration-2 group-hover:opacity-75 group-focus:underline font-medium">
                                    Читати новину
                                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                </p>
                                <p class="text-sm text-[var(--primary)]">12.12.2025</p>
                            </div>
                        </div>
                    </a>
                    <!-- End Card -->
                </div>
                <!-- End Grid -->
            </div>
            <!-- End Card Blog -->
        </div>
    </section>
    <!-- End Latest News -->

    <!-- Donate -->
    <!-- Features -->
    <section id="donate" class="w-full mx-auto bg-[var(--header-bg)]">
        <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <!-- Grid -->
            <div class="md:grid md:grid-cols-2 md:items-center md:gap-12 xl:gap-32">
                <div>
                    <img src="assets/images/donate.jpg" alt="Features Image">
                </div>
                <!-- End Col -->

                <div class="mt-5 sm:mt-10 lg:mt-0">
                    <div class="space-y-6 sm:space-y-8">
                        <!-- Title -->
                        <div class="space-y-2 md:space-y-4">
                            <h2 class="font-bold text-3xl lg:text-4xl text-black">
                                FC Chernigiv donate
                            </h2>
                            <p class="text-black">
                                Ми звертаємося до всіх співгромадян, земляків, організацій, спортивних клубів та просто небайдужих – будь ласка, допоможіть відродженню футболу в Чернігові. Будь-який донат принесе величезну користь майбутньому нашого регіону. Ваша допомога піде на збереження гри мільйонів у Місті-герої Чернігові.
                            </p>
                        </div>
                        <!-- End Title -->
                        <div class="mt-2 sm:mt-4">
                            <a class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color)] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none" href="#">
                                Детальніше
                            </a>
                        </div>
                    </div>
                </div>
                <!-- End Col -->
            </div>
            <!-- End Grid -->
        </div>
        <!-- End Features -->
    </section>
    <!-- End Donate -->

    <!-- Match center -->
     <section id="match-center">
        <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <div class="w-full text-left">
                <!-- Title -->
                <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                    <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Матч-Центр</h2>
                </div>
                <!-- End Title -->
                <!-- Grid -->
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- Card -->
                    <a class="group flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent hover:shadow-lg hover:shadow-yellow-500/30 focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-5 dark:hover:border-transparent dark:hover:shadow-black/40 dark:focus:border-transparent dark:focus:shadow-black/40" href="#">
                        <div class="mb-4">
                            <h3 class="flex justify-between font-semibold text-black">
                                <span class="flex items-center text-sm sm:text-sm md:text-xl">Попередній матч</span>
                                <span class="flex items-center">
                                    <Icon name="material-symbols:calendar-month-sharp" size="24" class="w-10 h-10 text-black mr-1" />
                                    <div>
                                        <h5 class="text-xs text-black">ВС 12.12.2025 - 16:00</h5>
                                    </div>
                                </span>
                            </h3>
                        </div>
                        
                        <div class="aspect-w-16 aspect-h-11 my-4">
                            <div class="flex justify-between">
                                <div class="w-1/3 text-center">
                                    <img
                                        src="assets/images/logo_black.svg"
                                        alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[48px] md:h-[96px]"
                                    />
                                    <span class="text-xs md:text-base">ФК Чернiгiв</span>
                                </div>
                                <div class="w-1/3 text-4xl md:text-6xl font-bold text-center">1-1</div>
                                <div class="w-1/3 text-center">
                                    <img
                                        src="assets/images/Logo_Mariupol.svg"
                                        alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[48px] md:h-[96px]"
                                    />
                                    <span class="text-xs md:text-base">Фенікс-Маріуполь</span>
                                </div>
                            </div>
                        </div>

                        <div class="block md:flex justify-between mt-2">
                            <div class="mt-auto mb-2 flex items-center gap-x-1">
                                <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                                <div>
                                    <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                                </div>
                            </div>
                            <div class="mt-auto mb-2 flex items-center gap-x-1">
                                <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                                <div>
                                    <h5 class="text-sm text-black">Vbet Перша ліга</h5>
                                </div>
                            </div>
                        </div>
                    </a>
                    <!-- End Card -->

                    <!-- Card -->
                    <a class="group flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent hover:shadow-lg hover:shadow-yellow-500/30 focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-5 dark:hover:border-transparent dark:hover:shadow-black/40 dark:focus:border-transparent dark:focus:shadow-black/40" href="#">
                        <div class="mb-4">
                            <h3 class="flex justify-between font-semibold text-black">
                                <span class="flex items-center text-sm sm:text-sm md:text-xl">Наступний матч</span>
                                <span class="flex items-center">
                                    <Icon name="material-symbols:calendar-month-sharp" size="24" class="w-10 h-10 text-black mr-1" />
                                    <div>
                                        <h5 class="text-xs text-black">ВС 12.12.2025 - 16:00</h5>
                                    </div>
                                </span>
                            </h3>
                        </div>
                        
                        <div class="aspect-w-16 aspect-h-11 my-4">
                            <div class="flex justify-between">
                                <div class="w-1/3 text-center">
                                    <img
                                        src="assets/images/logo_black.svg"
                                        alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[48px] md:h-[96px]"
                                    />
                                    <span class="text-xs md:text-base">ФК Чернiгiв</span>
                                </div>
                                <div class="w-1/3 text-4xl md:text-6xl font-bold text-center">-</div>
                                <div class="w-1/3 text-center">
                                    <img
                                        src="assets/images/vor.png"
                                        alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[48px] md:h-[96px]"
                                    />
                                    <span class="text-xs md:text-base">Ворскла</span>
                                </div>
                            </div>
                        </div>

                        <div class="block md:flex justify-between mt-2">
                            <div class="mt-auto mb-2 flex items-center gap-x-1">
                                <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                                <div>
                                    <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                                </div>
                            </div>
                            <div class="mt-auto mb-2 flex items-center gap-x-1">
                                <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                                <div>
                                    <h5 class="text-sm text-black">Vbet Перша ліга</h5>
                                </div>
                            </div>
                        </div>
                    </a>
                    <!-- End Card -->

                    <!-- Card -->
                    <a class="group flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent hover:shadow-lg hover:shadow-yellow-500/30 focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-5 dark:hover:border-transparent dark:hover:shadow-black/40 dark:focus:border-transparent dark:focus:shadow-black/40" href="/matches/results">
                        <div class="mb-4">
                            <h3 class="flex justify-between font-semibold text-black">
                                <span class="flex items-center text-sm sm:text-sm md:text-xl">Результати матчiв</span>
                                <span class="flex items-center">
                                    <Icon name="material-symbols:lists" size="24" class="w-10 h-10 text-black mr-1" />
                                    <div>
                                        <h5 class="text-xs text-black">Всi результати</h5>
                                    </div>
                                </span>
                            </h3>
                        </div>
                        
                        <div class="aspect-w-16 aspect-h-11 my-4">
                            <table class="table-auto w-full text-sm md:text-base text-black">
                                <tbody>
                                    <tr class="hover:opacity-75">
                                        <td class="py-1 border-t">12.12.2025</td>
                                        <td class="text-right border-t">ФК Чернiгiв</td>
                                        <td class="text-center border-t px-1">1-1</td>
                                        <td class="text-left border-t">Вокскла</td>
                                    </tr>
                                    <tr class="hover:opacity-75">
                                        <td class="py-1 border-t">12.12.2025</td>
                                        <td class="text-right border-t">ФК Чернiгiв</td>
                                        <td class="text-center border-t px-1">1-1</td>
                                        <td class="text-left border-t">ЮКСА</td>
                                    </tr>
                                    <tr class="hover:opacity-75">
                                        <td class="py-1 border-t">12.12.2025</td>
                                        <td class="text-right border-t">Фенікс-Маріуполь</td>
                                        <td class="text-center border-t px-1">1-2</td>
                                        <td class="text-left border-t">ФК Чернiгiв</td>
                                    </tr>
                                    <tr class="hover:opacity-75">
                                        <td class="py-1 border-t">12.12.2025</td>
                                        <td class="text-right border-t">ФК Чернiгiв</td>
                                        <td class="text-center border-t px-1">1-1</td>
                                        <td class="text-left border-t">Вокскла</td>
                                    </tr>
                                    <tr class="hover:opacity-75">
                                        <td class="py-1 border-t">12.12.2025</td>
                                        <td class="text-right border-t">Чорноморець</td>
                                        <td class="text-center border-t px-1">1-0</td>
                                        <td class="text-left border-t">ФК Чернiгiв</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </a>
                    <!-- End Card -->
                </div>
                <!-- End Grid -->
            </div>
        </div>
     </section>
     <!-- End Match Center -->
    
</template>

<script setup lang="ts"></script>

