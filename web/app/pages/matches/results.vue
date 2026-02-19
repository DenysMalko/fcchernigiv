<script setup lang="ts">
import LastMatch from '~/components/matches/LastMatch.vue';

useHead({
    title: 'Результати'
});
</script>

<template>
    <div
        class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-0">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Результати матчів</h2>
            </div>
            <!-- End Title -->
            <div class="max-w-5xl px-4 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto text-[var(--primary)]">
                <!-- Tabs -->
                <div class="w-full">
                    <div class="border-b border-[var(--primary)] px-0 md:px-4 mb-4">
                        <nav class="flex gap-x-4 justify-between md:justify-center" aria-label="Tabs" role="tablist"
                            aria-orientation="horizontal">
                            <a href="/matches/table"
                                class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none"
                                id="basic-tabs-item-1" aria-selected="true" data-hs-tab="#basic-tabs-1"
                                aria-controls="basic-tabs-1" role="tab">
                                Таблиця
                            </a>
                            <a href="/matches/fixtures"
                                class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none"
                                id="basic-tabs-item-2" aria-selected="false" data-hs-tab="#basic-tabs-2"
                                aria-controls="basic-tabs-2" role="tab">
                                Календар
                            </a>
                            <a href="/matches/results"
                                class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none active"
                                id="basic-tabs-item-3" aria-selected="false" data-hs-tab="#basic-tabs-3"
                                aria-controls="basic-tabs-3" role="tab">
                                Результати
                            </a>
                        </nav>
                    </div>
                </div>
                <!-- End Tabs -->

                <div class="flex justify-between mb-4">
                    <div class="tournament">
                        <!-- Select -->
                        <div class="relative inline-block">
                            <select id="hs-pro-select-model" data-hs-select='{
                                "placeholder": "Вибрати турнiр",
                                "toggleTag": "<button type=\"button\" aria-expanded=\"false\"><span class=\"me-2\" data-icon></span><span class=\"text-black\" data-title></span></button>",
                                "toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative py-1.5 ps-3 pe-7 inline-flex justify-center items-center text-start bg-[var(--header-bg)] text-black text-sm align-middle focus:outline-hidden before:absolute before:inset-0 before:z-1",
                                "dropdownClasses": "mt-2 z-50 w-50 start-0 p-1 space-y-0.5 bg-[var(--primary)] border border-black shadow-xl",
                                "optionClasses": "hs-selected:opacity-75 py-2 px-4 w-full text-sm text-black cursor-pointer hover:opacity-75 focus:outline-hidden focus:opacity-75",
                                "optionTemplate": "<div><div class=\"flex items-center\"><div class=\"me-2\" data-icon></div><div class=\"text-gray-800 dark:text-neutral-200\" data-title></div></div><div class=\"text-sm text-gray-500 dark:text-neutral-500\" data-description></div></div>",
                                "extraMarkup": "<div class=\"absolute top-1/2 end-2 cursor-pointer -translate-y-1/2\"><svg class=\"shrink-0 size-4 text-black\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></svg></div>"
                                }' class="hidden">
                                <option value="">Сезон</option>
                                <option value="1">Перша ліга</option>
                                <option value="2">Друга ліга</option>
                                <option value="3">Чемпiонат мicта</option>
                                <option value="4">Кубок Украини</option>
                            </select>
                        </div>
                        <!-- End Select -->
                    </div>
                    <div class="year">
                        <!-- Select -->
                        <div class="relative inline-block">
                            <select id="hs-pro-select-model" data-hs-select='{
                                "placeholder": "Вибрати сезон",
                                "toggleTag": "<button type=\"button\" aria-expanded=\"false\"><span class=\"me-2\" data-icon></span><span class=\"text-black\" data-title></span></button>",
                                "toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative py-1.5 ps-3 pe-7 inline-flex justify-center items-center text-start bg-[var(--header-bg)] text-black text-sm align-middle focus:outline-hidden before:absolute before:inset-0 before:z-1",
                                "dropdownClasses": "mt-2 z-50 w-50 end-0 p-1 space-y-0.5 bg-[var(--primary)] border border-black shadow-xl",
                                "optionClasses": "hs-selected:opacity-75 py-2 px-4 w-full text-sm text-black cursor-pointer hover:opacity-75 focus:outline-hidden focus:opacity-75",
                                "optionTemplate": "<div><div class=\"flex items-center\"><div class=\"me-2\" data-icon></div><div class=\"text-gray-800 dark:text-neutral-200\" data-title></div></div><div class=\"text-sm text-gray-500 dark:text-neutral-500\" data-description></div></div>",
                                "extraMarkup": "<div class=\"absolute top-1/2 end-2 cursor-pointer -translate-y-1/2\"><svg class=\"shrink-0 size-4 text-black\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></svg></div>"
                                }' class="hidden">
                                <option value="">Сезон</option>
                                <option value="1">2024/25</option>
                                <option value="2">2023/24</option>
                                <option value="3">2022/23</option>
                                <option value="4">2021/22</option>
                            </select>
                        </div>
                        <!-- End Select -->

                    </div>
                </div>

                <!-- Content -->

                <!-- Latest News -->
                <LastMatch />
                <!-- END Latest News -->

                <!-- Calendar -->
                <div class="text-lg md:text-xl font-semibold text-[var(--primary)] mb-4">Жовтень</div>

                <!-- Row -->
                <a href="#"
                    class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div
                        class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">Д</span>
                        </div>

                        <div class="flex items-center gap-x-1 w-32">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                            </div>
                        </div>

                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">19:30</span>
                            <span class="text-xs">ЧТ - 12.12.2025</span>
                        </div>

                        <div class="flex gap-4 md:min-w-md">
                            <div class="flex justify-between text-black w-full">
                                <div class="w-1/3 text-center">
                                    <img src="assets/images/logo_black.svg" alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[24px] md:h-[48px]" />
                                    <span class="text-xs md:text-base">ФК Чернiгiв</span>
                                </div>
                                <div class="w-1/3 text-4xl md:text-6xl font-bold text-center">1-1</div>
                                <div class="w-1/3 text-center">
                                    <img src="assets/images/Logo_Mariupol.svg" alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[24px] md:h-[48px]" />
                                    <span class="text-xs md:text-base">Фенікс-Маріуполь</span>
                                </div>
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
                <a href="#"
                    class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div
                        class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">В</span>
                        </div>

                        <div class="flex items-center gap-x-1 w-32">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                            </div>
                        </div>

                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">19:30</span>
                            <span class="text-xs">ЧТ - 12.12.2025</span>
                        </div>

                        <div class="flex gap-4 md:min-w-md">
                            <div class="flex justify-between text-black w-full">
                                <div class="w-1/3 text-center">
                                    <img src="assets/images/Logo_Mariupol.svg" alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[24px] md:h-[48px]" />
                                    <span class="text-xs md:text-base">Фенікс-Маріуполь</span>
                                </div>
                                <div class="w-1/3 text-4xl md:text-6xl font-bold text-center">3-3</div>
                                <div class="w-1/3 text-center">
                                    <img src="assets/images/logo_black.svg" alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[24px] md:h-[48px]" />
                                    <span class="text-xs md:text-base">ФК Чернiгiв</span>
                                </div>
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
                <a href="#"
                    class="block hover:shadow-lg hover:shadow-yellow-500/30 dark:hover:shadow-black-500/30 transition">
                    <div
                        class="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row gap-4 bg-[var(--header-bg)] p-4 md:p-6 lg:p-8 text-black mb-4 flex-row">
                        <div class="flex items-center">
                            <span class="border-r pr-4">Д</span>
                        </div>

                        <div class="flex items-center gap-x-1 w-32">
                            <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-black" />
                            <div>
                                <h5 class="text-sm text-black">Чернiгiв Арена</h5>
                            </div>
                        </div>

                        <div class="flex items-start justify-center flex-col">
                            <span class="text-xl">19:30</span>
                            <span class="text-xs">ЧТ - 12.12.2025</span>
                        </div>

                        <div class="flex gap-4 md:min-w-md">
                            <div class="flex justify-between text-black w-full">
                                <div class="w-1/3 text-center">
                                    <img src="assets/images/logo_black.svg" alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[24px] md:h-[48px]" />
                                    <span class="text-xs md:text-base">ФК Чернiгiв</span>
                                </div>
                                <div class="w-1/3 text-4xl md:text-6xl font-bold text-center">2-1</div>
                                <div class="w-1/3 text-center">
                                    <img src="assets/images/vor.png" alt="FC Chernigiv"
                                        class="mx-auto w-auto h-[24px] md:h-[48px]" />
                                    <span class="text-xs md:text-base">Ворскла</span>
                                </div>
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

            </div>
        </div>
    </div>
</template>
