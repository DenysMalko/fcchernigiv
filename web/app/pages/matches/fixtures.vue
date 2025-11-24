<template>
    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-0">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Календар матчів</h2>
            </div>
            <!-- End Title -->
            <div class="max-w-5xl px-4 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto text-[var(--primary)]">
                <!-- Tabs -->
                <div class="w-full">
                    <div class="border-b border-[var(--primary)] px-0 md:px-4 mb-4">
                        <nav class="flex gap-x-4 justify-between md:justify-center" aria-label="Tabs" role="tablist" aria-orientation="horizontal">
                            <a href="/matches/table" class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none" id="basic-tabs-item-1" aria-selected="true" data-hs-tab="#basic-tabs-1" aria-controls="basic-tabs-1" role="tab">
                                Таблиця
                            </a>
                            <a href="/matches/fixtures" class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none active" id="basic-tabs-item-2" aria-selected="false" data-hs-tab="#basic-tabs-2" aria-controls="basic-tabs-2" role="tab">
                                Календар
                            </a>
                            <a href="/matches/results" class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none" id="basic-tabs-item-3" aria-selected="false" data-hs-tab="#basic-tabs-3" aria-controls="basic-tabs-3" role="tab">
                                Результати
                            </a>
                        </nav>
                    </div>
                </div>
                <!-- End Tabs -->
                
                <!-- Next match -->
                <!-- Card -->
                <div class="group mb-4 flex flex-col h-full bg-[var(--header-bg)] border border-[var(--border)] hover:border-transparent focus:outline-hidden focus:border-transparent focus:shadow-lg transition duration-300 p-4 md:p-6 lg:p-8 dark:hover:border-transparent" href="#">
                    <div class="mb-4 w-full">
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
                    
                    <div class="aspect-w-16 aspect-h-11 my-4 w-full lg:max-w-md mx-auto">
                        <div class="flex justify-between text-black">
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

                    <div class="block md:flex justify-between mt-2 w-full">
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
                    
                    <div class="mt-2 mx-auto sm:mt-4">
                        <a class="py-2 px-8 inline-flex items-center gap-x-2 text-sm font-medium bg-black border border-transparent text-[var(--btn-color)] hover:opacity-75 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none" href="#">
                            Детальніше
                        </a>
                    </div>
                </div>
                <!-- End Card -->
                <!-- End next match -->
                
                <!-- Calendar -->
                <div class="text-lg md:text-xl font-semibold text-[var(--primary)] mb-4">Жовтень</div>
                
                <!-- Row -->
                <a href="#" class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">Д</span>
                        </div>
                        
                        <div class="flex items-center gap-x-1 w-40">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                            </div>
                        </div>
                        
                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">19:30</span>
                            <span class="text-xs">ЧТ - 12.12.2025</span>
                        </div>
                        
                        <div class="flex gap-4">
                            <div class="flex w-[48px] md:w-[96px]">
                                <img
                                    src="assets/images/vor.png"
                                    alt="FC Chernigiv"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]"
                                />
                            </div>
                            <div class="flex flex-col justify-center">
                                <span class="text-xs md:text-2xl">Ворскла</span>
                            </div>
                        </div>

                        <div class="flex lg:ml-auto lg:justify-center items-center gap-x-1">
                            <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Vbet Перша ліга</h5>
                            </div>
                        </div>
                    </div>
                </a>
                <!-- End Row -->

                <!-- Row -->
                <a href="#" class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">В</span>
                        </div>
                        
                        <div class="flex items-center gap-x-1 w-40">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Славутич Арена</h5>
                            </div>
                        </div>
                        
                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">16:30</span>
                            <span class="text-xs">ПТ - 12.12.2025</span>
                        </div>
                        
                        <div class="flex gap-4">
                            <div class="flex w-[48px] md:w-[96px]">
                                <img
                                    src="assets/images/Logo_Mariupol.svg"
                                    alt="FC Chernigiv"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]"
                                />
                            </div>
                            <div class="flex flex-col justify-center">
                                <span class="text-xs md:text-2xl">Фенікс-Маріуполь</span>
                            </div>
                        </div>

                        <div class="flex lg:ml-auto lg:justify-center items-center gap-x-1">
                            <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Vbet Перша ліга</h5>
                            </div>
                        </div>
                    </div>
                </a>
                <!-- End Row -->

                <!-- Row -->
                <a href="#" class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">Д</span>
                        </div>
                        
                        <div class="flex items-center gap-x-1 w-40">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                            </div>
                        </div>
                        
                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">19:30</span>
                            <span class="text-xs">ЧТ - 12.12.2025</span>
                        </div>
                        
                        <div class="flex gap-4">
                            <div class="flex w-[48px] md:w-[96px]">
                                <img
                                    src="assets/images/vor.png"
                                    alt="FC Chernigiv"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]"
                                />
                            </div>
                            <div class="flex flex-col justify-center">
                                <span class="text-xs md:text-2xl">Ворскла</span>
                            </div>
                        </div>

                        <div class="flex lg:ml-auto lg:justify-center items-center gap-x-1">
                            <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Vbet Перша ліга</h5>
                            </div>
                        </div>
                    </div>
                </a>
                <!-- End Row -->

                <div class="text-lg md:text-xl font-semibold text-[var(--primary)] mb-4">Листопад</div>

                <!-- Row -->
                <a href="#" class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">В</span>
                        </div>
                        
                        <div class="flex items-center gap-x-1 w-40">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Славутич Арена</h5>
                            </div>
                        </div>
                        
                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">16:30</span>
                            <span class="text-xs">ПТ - 12.12.2025</span>
                        </div>
                        
                        <div class="flex gap-4">
                            <div class="flex w-[48px] md:w-[96px]">
                                <img
                                    src="assets/images/Logo_Mariupol.svg"
                                    alt="FC Chernigiv"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]"
                                />
                            </div>
                            <div class="flex flex-col justify-center">
                                <span class="text-xs md:text-2xl">Фенікс-Маріуполь</span>
                            </div>
                        </div>

                        <div class="flex lg:ml-auto lg:justify-center items-center gap-x-1">
                            <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Vbet Перша ліга</h5>
                            </div>
                        </div>
                    </div>
                </a>
                <!-- End Row -->

                <!-- Row -->
                <a href="#" class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">Д</span>
                        </div>
                        
                        <div class="flex items-center gap-x-1 w-40">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                            </div>
                        </div>
                        
                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">19:30</span>
                            <span class="text-xs">ЧТ - 12.12.2025</span>
                        </div>
                        
                        <div class="flex gap-4">
                            <div class="flex w-[48px] md:w-[96px]">
                                <img
                                    src="assets/images/vor.png"
                                    alt="FC Chernigiv"
                                    class="mx-auto w-auto h-[48px] md:h-[96px]"
                                />
                            </div>
                            <div class="flex flex-col justify-center">
                                <span class="text-xs md:text-2xl">Ворскла</span>
                            </div>
                        </div>

                        <div class="flex lg:ml-auto lg:justify-center items-center gap-x-1">
                            <Icon name="solar:cup-bold" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Vbet Перша ліга</h5>
                            </div>
                        </div>
                    </div>
                </a>
                <!-- End Row -->


                <!-- End calendar -->
            </div>
        </div>
    </div>
</template>

<script setup lang="ts"></script>