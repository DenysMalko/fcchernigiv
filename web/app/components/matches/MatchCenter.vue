<template>
    <section id="match-center">
        <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <div class="w-full text-left">
                <!-- Title -->
                <div class="mx-auto text-left mb-4 md:mb-6 lg:mb-8">
                    <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Матч-Центр</h2>
                </div>
                <!-- End Title -->
                <!-- Grid -->
                <div class="grid xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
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
</template>
