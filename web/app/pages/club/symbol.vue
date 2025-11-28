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
                    Символiка
                </h1>
            </div>
        </div>
    </div>
    <!-- End Hero -->
    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Timeline -->
            <div class="max-w-5xl mx-auto py-4 md:py-6 lg:py-8 text-[var(--primary)]">
                <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                    <img class="mb-4 mx-auto" src="assets/images/sym1.png" alt="Avatar">
                </div>
                
                <p class="text-base mb-4 sm:mb-8">
                    Назва клубу – це данина рідному місту! Емблема – втілення нової сили в українському футболі.
                </p>
                <p class="text-base mb-4 sm:mb-8">
                    ФК Чернігів – клуб, який не йде протоптаними дорогами, а створює свою унікальну формулу успішної і улюбленої вболівальниками команди.
                </p>
                <p class="text-base mb-4 sm:mb-8">
                    В Україні немає тигрів, але всім відомі найкращі якості характеру цієї тварини: сила, спритність та дух переможца!
                </p>

                <figure class="my-4 sm:my-12">
                    <img class="object-cover mx-auto" src="assets/images/sym2.png" alt="Blog Image">
                    <figcaption class="mt-3 text-sm text-center">
                        Чорний ігровий комплект форми
                    </figcaption>
                </figure>

                <figure class="my-4 sm:my-12">
                    <img class="object-cover mx-auto" src="assets/images/sym3.png" alt="Blog Image">
                    <figcaption class="mt-3 text-sm text-center">
                        Жовто-чорний ігровий комплект форми
                    </figcaption>
                </figure>

                <figure class="my-4 sm:my-12">
                    <img class="object-cover mx-auto" src="assets/images/sym4.png" alt="Blog Image">
                    <figcaption class="mt-3 text-sm text-center">
                        Повсякденне екіпірування
                    </figcaption>
                </figure>
            </div>
            <!-- End Timeline -->
        </div>
    </div>
</template>

<script setup lang="ts"></script>