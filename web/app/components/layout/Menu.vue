<script setup lang="ts"></script>

<template>
    <div id="hs-navbar-basic-usage"
        class="px-2 sm:px-0 lg:px-2 hidden hs-collapse overflow-hidden transition-all duration-300 basis-full sm:basis-auto sm:block sm:grow-0"
        aria-labelledby="hs-navbar-basic-usage-collapse">
        <div class="flex flex-col gap-y-3 sm:gap-y-0 my-5 sm:flex-row sm:items-center sm:justify-end sm:my-0 lg:ps-4">
            <NuxtLink to="/news"
                class="text-base sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 font-medium text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75"
                aria-current="page">Новини</NuxtLink>

            <div
                class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button"
                    class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    Команда
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-3">
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/team/staff">
                                Керiвництво
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/team/squad">
                                Склад
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/team/junior">
                                ФК Чернiгiв U-19
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button"
                    class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    Клуб
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-3">
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/club/donate">
                                FC Chernigiv Donate
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/club/history">
                                Iсторiя
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/club/symbol">
                                Символiка
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/club/stadion">
                                Стадiон
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/club/achievements">
                                Досягнення
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/club/contacts ">
                                Контакти
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button"
                    class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    Сезон
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-3">
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/matches/table">
                                Турнірна таблиця
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/matches/fixtures">
                                Календар
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/matches/results">
                                Результати матчів
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button"
                    class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    ДЮСШ
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-4">
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school">
                                Про ДЮСШ ФК
                            </a>
                        </div>
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-5">
                                ФК Чернiгiв U-5
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-6">
                                ФК Чернiгiв U-6
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-7">
                                ФК Чернiгiв U-7
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-8">
                                ФК Чернiгiв U-8
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-9">
                                ФК Чернiгiв U-9
                            </a>
                        </div>
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-10">
                                ФК Чернiгiв U-10
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-11">
                                ФК Чернiгiв U-11
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-12">
                                ФК Чернiгiв U-12
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-13">
                                ФК Чернiгiв U-13
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-14">
                                ФК Чернiгiв U-14
                            </a>
                        </div>
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-15">
                                ФК Чернiгiв U-15
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-16">
                                ФК Чернiгiв U-16
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-17">
                                ФК Чернiгiв U-17
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/school/u-18">
                                ФК Чернiгiв U-18
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button"
                    class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    Уболiвальникам
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-2">
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/media/social">
                                Ми в соцмережах
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/media/tickets">
                                Квиткова програма
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/media/merch">
                                Наша атрибутика
                            </a>
                        </div>
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/media/foto">
                                Фото
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/media/foto?catId=fotoSchool">
                                Фото ДЮСШ
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/media/video">
                                Вiдео
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button"
                    class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    Партнерам
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-2">
                        <div class="flex flex-col">
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/partners">
                                Нашi партнери
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/partners/possibilities">
                                Нашi можливостi
                            </a>
                            <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                href="/partners/cooperation">
                                Спiвпраця з нами
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
