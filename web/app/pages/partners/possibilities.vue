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
                    Наші можливості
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
                    ФК Чернігів – постійно зростаючий проект. Ми маємо хороші рекламні можливості, які можуть зацікавити наших потенційних партнерів. Співпрацюючи з нами, ви працюєте з професійним футбольним клубом, що проводить близько 30 офіційних матчів за сезон. Всі поєдинки транслюються в прямому ефірі, а значить, вашу рекламу бачать вболівальники по всій країні. Крім того, інфраструктура постійно здається в оренду, таким чином, ви отримуєте практично цілодобову рекламу, не обмежуючись тільки матчами основної команди.
                </p>
                <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                    <img class="mb-4 w-full" src="assets/images/pos1.jpg" alt="Avatar">
                </div>
                <p class="mt-1 mb-4 text-base">
                    У нас є:
                </p>
                <ul class="text-base mb-4 sm:mb-8 list-disc list-inside">
                    <li>понад 150000 відвідувачів спорткомплексу</li>
                    <li>близько 15000 спортсменів, які регулярно займаються</li>
                    <li>понад 7000 тренувань, матчів та інших заходів</li>
                    <li>більше 15 мільйонів автомобілів, що проїжджають в безпосередній близькості від спорткомплексу по трасі міжнародного значення</li>
                    <li>понад 100 статей та понад 50 відеосюжетів з загальним охопленням 100000 осіб</li>
                    <li>понад 700000 відвідувачів (з них понад 30000 унікальних) на сайті та офіційній сторінці у Facebook</li>
                    <li>понад 79000 переглядів відеоматеріалів на офіційному клубному каналі в YouTube</li>
                </ul>
                <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                    <img class="mb-4 w-full" src="assets/images/pos2.jpg" alt="Avatar">
                </div>
            </div>
            <!-- End Timeline -->
        </div>
    </div>
</template>

<script setup lang="ts"></script>