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
                    Досягнення
                </h1>
            </div>
        </div>
    </div>
    <!-- End Hero -->

    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Timeline -->
            <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                <!-- List -->
                <div class="space-y-3">
                    <h3 class="mb-4 text-xl">Футбол</h3>

                    <dl class="flex flex-col sm:flex-row items-baseline gap-1 sm:gap-4 lg:gap-6 text-left mb-4">
                        <dt class="min-w-40 pr-4 whitespace-nowrap">
                            <span class="text-sm font-bold">Чемпiонат ААФУ:</span>
                        </dt>
                        <dd>
                            <ul>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Фіналіст Чемпіонату України серед аматорів [2013, 2020]
                                </li>
                            </ul>
                        </dd>
                    </dl>

                    <dl class="flex flex-col sm:flex-row items-baseline gap-1 sm:gap-4 lg:gap-6 text-left mb-4">
                        <dt class="min-w-40 pr-4 whitespace-nowrap">
                            <span class="text-sm font-bold">Обласні чемпіонати:</span>
                        </dt>
                        <dd>
                            <ul>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Чемпіон Чернігівської області [2020]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Віце-чемпіон Чернігівської області [2011]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Бронзовий призер Чемпіонату Чернігівської області [2013]
                                </li>
                            </ul>
                        </dd>
                    </dl>

                    <dl class="flex flex-col sm:flex-row items-baseline gap-1 sm:gap-4 lg:gap-6 text-left mb-4">
                        <dt class="min-w-40 pr-4 whitespace-nowrap">
                            <span class="text-sm font-bold">Міські чемпіонати:</span>
                        </dt>
                        <dd>
                            <ul>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Переможець Відкритого Чемпіонату Чернігова з футболу [2017]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Віце-чемпіон Чернігова [2003]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Переможець Чернігівської Прем’єр-ліги [2016]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Віце-чемпіон Чернігівської Прем’єр-ліги [2014]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Бронзовий призер Чернігівської Прем’єр-ліги [2015
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Переможець Чемпіонату Чернігова «Зимова Іскра» [2013, 2017]
                                </li>
                            </ul>
                        </dd>
                    </dl>

                    <dl class="flex flex-col sm:flex-row items-baseline gap-1 sm:gap-4 lg:gap-6 text-left mb-4">
                        <dt class="min-w-40 pr-4 whitespace-nowrap">
                            <span class="text-sm font-bold">Кубки області:</span>
                        </dt>
                        <dd>
                            <ul>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Володар Кубка Чернігівської області [2012]
                                </li>
                            </ul>
                        </dd>
                    </dl>

                    <dl class="flex flex-col sm:flex-row items-baseline gap-1 sm:gap-4 lg:gap-6 text-left mb-4">
                        <dt class="min-w-40 pr-4 whitespace-nowrap">
                            <span class="text-sm font-bold">Міські кубки:</span>
                        </dt>
                        <dd>
                            <ul>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Володар Кубка Чернігова [2004, 2010]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Фіналіст Кубка Чернігівської Прем’єр-ліги [2016]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Фіналіст Кубка Чернігова «Зимова Іскра» [2016]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Володар YSB Cup [2011, 2013, 2017]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Бронзовий призер YSB Cup [2012, 2016]
                                </li>
                            </ul>
                        </dd>
                    </dl>

                    <h3 class="mb-4 text-xl">Футзал</h3>

                    <dl class="flex flex-col sm:flex-row items-baseline gap-1 sm:gap-4 lg:gap-6 text-left mb-4">
                        <dt class="min-w-40 pr-4 whitespace-nowrap">
                            <span class="text-sm font-bold">Обласні чемпіонати:</span>
                        </dt>
                        <dd>
                            <ul>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Віце-чемпіон Чернігівської області [2007, 2008, 2009, 2010]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Бронзовий призер Чемпіонату Чернігівської області [2011]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Чемпіон Чернігівського району [2006]
                                </li>
                            </ul>
                        </dd>
                    </dl>

                    <dl class="flex flex-col sm:flex-row items-baseline gap-1 sm:gap-4 lg:gap-6 text-left mb-4">
                        <dt class="min-w-40 pr-4 whitespace-nowrap">
                            <span class="text-sm font-bold">Міські чемпіонати:</span>
                        </dt>
                        <dd>
                            <ul>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Бронзовий призер Чемпіонату Чернігова [2010, 2011, 2012]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Володар Кубка Чернігівської області [2012]
                                </li>
                                <li class="me-1 inline-flex items-center text-sm w-full">
                                    Володар Кубка Чернігова [2010, 2011]
                                </li>
                            </ul>
                        </dd>
                    </dl>
                    
                </div>
            </div>
            <!-- End Timeline -->
        </div>
    </div>
</template>

<script setup lang="ts"></script>