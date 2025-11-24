<template>
    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Title -->
            <div class="mx-auto text-left mb-0">
                <h2 class="text-2xl font-bold md:text-4xl md:leading-tight text-[var(--primary)]">Турнірна таблиця</h2>
            </div>
            <!-- End Title -->
            <div class="max-w-5xl px-4 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto text-[var(--primary)]">
                <!-- Tabs -->
                <div class="w-full">
                    <div class="border-b border-[var(--primary)] px-0 md:px-4 mb-4">
                        <nav class="flex gap-x-4 justify-between md:justify-center" aria-label="Tabs" role="tablist" aria-orientation="horizontal">
                            <a href="/matches/table" class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none active" id="basic-tabs-item-1" aria-selected="true" data-hs-tab="#basic-tabs-1" aria-controls="basic-tabs-1" role="tab">
                                Таблиця
                            </a>
                            <a href="/matches/fixtures" class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none" id="basic-tabs-item-2" aria-selected="false" data-hs-tab="#basic-tabs-2" aria-controls="basic-tabs-2" role="tab">
                                Календар
                            </a>
                            <a href="/matches/results" class="hs-tab-active:font-semibold hs-tab-active:border-[var(--primary)] hs-tab-active:text-[var(--primary)] py-4 px-2 md:px-4 inline-flex items-center gap-x-4 border-b-4 border-transparent text-base whitespace-nowrap text-[var(--primary)] hover:opacity-75 focus:outline-hidden focus:text-[var(--primary)] disabled:opacity-50 disabled:pointer-events-none" id="basic-tabs-item-3" aria-selected="false" data-hs-tab="#basic-tabs-3" aria-controls="basic-tabs-3" role="tab">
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
                <!-- Table -->
                <table class="min-w-full divide-y divide-[var(--primary)]">
                    <thead class="bg-[var(--header-bg)] text-black">
                    <tr>
                        <th scope="col" class="px-4 md:px-6 py-3 text-start">
                            <span class="text-xs font-semibold uppercase w-3xl">Команда</span>
                        </th>

                        <th scope="col" class="px-4 md:px-6 py-3 text-center">
                            <span class="text-xs font-semibold uppercase">М</span>
                        </th>

                        <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                            <span class="text-xs font-semibold uppercase">В</span>
                        </th>

                        <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                            <span class="text-xs font-semibold uppercase">Н</span>
                        </th>

                        <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                            <span class="text-xs font-semibold uppercase">П</span>
                        </th>

                        <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                            <span class="text-xs font-semibold uppercase">ЗАБ</span>
                        </th>

                        <th scope="col" class="px-4 md:px-6 py-3 text-center hidden md:table-cell">
                            <span class="text-xs font-semibold uppercase">ПРО</span>
                        </th>
                        
                        <th scope="col" class="px-4 md:px-6 py-3 text-center">
                            <span class="text-xs font-semibold uppercase">РIЗ</span>
                        </th>
                        
                        <th scope="col" class="px-4 md:px-6 py-3 text-center">
                            <span class="text-xs font-semibold uppercase">О</span>
                        </th>
                    </tr>
                    </thead>

                    <tbody class="divide-y divide-[var(--primary)]">
                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">1.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_buk.png" alt="Avatar">
                                        <span class="text-sm">Буковина</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">13</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">0</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">36</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">24</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">42</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">2.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_cho.png" alt="Avatar">
                                        <span class="text-sm">Чорноморець</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowra text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">5</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">1</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">22</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">8</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">25</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">3.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_lb.png" alt="Avatar">
                                        <span class="text-sm">Лівий Берег</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">26</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">33</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->
                         <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">1.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_buk.png" alt="Avatar">
                                        <span class="text-sm">Буковина</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">13</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">0</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">36</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">24</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">42</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">2.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_cho.png" alt="Avatar">
                                        <span class="text-sm">Чорноморець</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowra text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">5</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">1</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">22</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">8</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">25</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">3.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_lb.png" alt="Avatar">
                                        <span class="text-sm">Лівий Берег</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">26</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">33</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->
                         <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">1.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_buk.png" alt="Avatar">
                                        <span class="text-sm">Буковина</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">13</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">0</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">36</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">24</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">42</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">2.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_cho.png" alt="Avatar">
                                        <span class="text-sm">Чорноморець</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowra text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">5</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">1</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">22</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">8</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">25</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->

                        <!-- ROW START -->
                        <tr>
                            <td class="h-px w-auto whitespace-nowrap w-3xl">
                                <div class="px-4 md:px-6 py-3 flex items-center gap-x-3">
                                    <span class="text-sm">3.</span>
                                    <span class="flex items-center gap-x-2">
                                        <img class="w-[24px]" src="assets/images/logo_mini_lb.png" alt="Avatar">
                                        <span class="text-sm">Лівий Берег</span>
                                    </span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">16</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">10</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">3</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">26</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center hidden md:table-cell">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">12</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">14</span>
                                </div>
                            </td>
                            <td class="h-px w-auto whitespace-nowrap text-center">
                                <div class="px-4 md:px-6 py-3">
                                    <span class="text-sm">33</span>
                                </div>
                            </td>
                        </tr>
                        <!-- ROW END -->
                    </tbody>
                </table>
                <!-- End Table -->
            </div>
        </div>
    </div>
</template>

<script setup lang="ts"></script>