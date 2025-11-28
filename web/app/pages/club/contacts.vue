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
                    Контакти
                </h1>
            </div>
        </div>
    </div>
    <!-- End Hero -->

    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Timeline -->
            <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                <!-- Contact -->
                <div id="contact">
                    <!-- Grid -->
                    <div class="grid grid-cols-1 md:grid-cols-1 gap-x-10 lg:gap-x-16">
                        <div class="md:order-2 pb-10 mb-10 md:border-b-0 md:pb-0 md:mb-0">
                            <!-- Item -->
                            <div class="flex gap-x-5 mb-4 sm:mb-6 lg:mb-8">
                                <Icon name="material-symbols:location-on" size="24" class="w-10 h-10 text-[var(--primary)]" />
                                <div class="grow">
                                    <h4 class="font-semibold">Домашній стадіон:</h4>

                                    <p class="mt-1 text-sm">
                                    Чернігів-Арена<br>
                                    вул. Кільцева, 2а
                                    </p>
                                </div>
                            </div>
                            <!-- End Item -->

                            <!-- Item -->
                            <div class="flex gap-x-5 mb-4 sm:mb-6 lg:mb-8">
                                <Icon name="material-symbols:mail-sharp" size="24" class="w-10 h-10 text-[var(--primary)]" />
                                <div class="grow">
                                    <h4 class="font-semibold">Email us:</h4>

                                    <a class="mt-1 text-sm hover:underline focus:outline-hidden" href="#mailto:fc.chernigiv@gmail.com" target="_blank">
                                        fc.chernigiv@gmail.com (основний)
                                    </a><br />
                                    <a class="mt-1 text-sm hover:underline focus:outline-hidden" href="#mailto:chernigiv.fc@gmail.com" target="_blank">
                                        chernigiv.fc@gmail.com (виконавчий директор)
                                    </a>
                                </div>
                            </div>
                            <!-- End Item -->

                            <!-- Item -->
                            <div class="flex gap-x-5 mb-4 sm:mb-6 lg:mb-8">
                                <Icon name="material-symbols:call" size="24" class="w-10 h-10 text-[var(--primary)]" />
                                <div class="grow">
                                    <h4 class="font-semibold">Телефон:</h4>
                                    <p class="mt-1">+380 (93) 570 22 66 – оренда поля, майданчиків (міні-футбол, теніс, баскетбол)</p>
                                    <p class="mt-1">+380 (63) 568 19 62, +380 (95) 688 50 85 – ДЮСШ ФК Чернiгiв</p>
                                    <p class="mt-1">+390 (93) 013 54 48 – для запитів ЗМІ, співпраця, реклама</p>
                                    <p class="mt-1">+380 (93) 791 40 23 – інші питання</p>
                                </div>
                            </div>
                            <!-- End Item -->
                        </div>
                        <!-- End Col -->
                    </div>
                    <!-- End Grid -->
                </div>
                <!-- End Contact -->
            </div>
            <!-- End Timeline -->
        </div>
    </div>
</template>

<script setup lang="ts"></script>