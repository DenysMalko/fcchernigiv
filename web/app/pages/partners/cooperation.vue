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
                    Співпраця з нами
                </h1>
            </div>
        </div>
    </div>
    <!-- End Hero -->

    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <!-- Timeline -->
            <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                <p class="mt-1 mb-4 text-base">
                    ФК Чернігів – надійний партнер. Ми будемо раді будь-яким пропозиціям про співпрацю. Чекаємо ваших листів!
                </p>
                <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                    <img class="mb-4 w-full" src="assets/images/coop1.png" alt="Avatar">
                </div>
                <p class="mt-1 mb-4 text-base">
                    Контакти для зв’язку:
                </p>
                <ul class="text-base mb-4 sm:mb-8">
                    <li>+ 380 93 791 40 23</li>
                    <li>+ 380 93 013 54 48</li>
                </ul>
                <ul class="text-base mb-4 sm:mb-8">
                    <li>fc.chernigiv@gmail.com</li>
                    <li>alex.grebennikov99@gmail.com</li>
                </ul>
                <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                    <img class="mb-4 w-full" src="assets/images/coop2.jpg" alt="Avatar">
                </div>
            </div>
            <!-- End Timeline -->
        </div>
    </div>
</template>

<script setup lang="ts"></script>