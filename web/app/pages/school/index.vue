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
                    ДЮСШ ФК Чернігів
                </h1>
            </div>
        </div>
    </div>
    <!-- End Hero -->

    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <div class="w-full text-left">
            <div class="max-w-5xl py-4 md:py-6 lg:py-8 mx-auto text-[var(--primary)]">
                <!-- Content -->
                <div class="space-y-5 md:space-y-8 text-[var(--primary)]">
                    <p class="mt-1 mb-4 text-base">
                        ДЮСШ ФК Чернігів – відносно молодий проект, що стартував у 2017 році. Клуб навмисно не пішов шляхом переманювання талановитих вихованців двох найбільш відомих шкіл Чернігова – «Юності» та «Десни», а почав набір дiтей з найменшого віку. Лояльна політика та правильний підхід до справи виховання юних футболістів дозволили ДЮСШ ФК Чернігів досить швидко завоювати довіру хлопців та їхніх батьків, бо дитячий тренер – не тільки вчитель, наставник, але ще й аніматор, головне завдання якого – захопити дитину футболом, а не змусити бити всі рекорди результативності в семирічному віці.
                    </p>
                    <p class="mt-1 mb-4 text-base">
                        Вихованці ФК Чернігів регулярно виступають у всеукраїнських та міжнародних турнірах. Станом на 2022 рік в ДЮСШ займається більше двохсот дітей, з яких більше ста беруть участь у змаганнях. З 1 травня 2021 року клубна школа перебудувалася на європейську систему – кожен тренер веде свою групу два роки і передає її наступному. Це необхідно для того, щоб максимально розкрити потенціал кожної дитини і не упустити талановитих хлопців через суб’єктивні погляди конкретного наставника.
                    </p>
                    <h4 class="text-xl font-bold md:text-2xl md:leading-tight text-[var(--primary)]">
                        Тренерський штаб
                    </h4>
                    
                    <!-- Grid -->
                    <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div class="text-center">
                            <img class="w-full" src="assets/images/u19_1.jpg" alt="Avatar">
                            <div class="mt-2 sm:mt-4">
                                <h3 class="text-sm font-medium sm:text-base lg:text-lg mb-2">
                                    Андрій Миколайович Поляниця
                                </h3>
                                <p class="text-xs sm:text-sm">
                                    Директор ДЮСШ ФК Чернiгiв
                                </p>
                                <p class="text-xs sm:text-sm">
                                    +38 (063) 628 13 86
                                </p>
                            </div>
                        </div>
                        <!-- End Col -->

                        <div class="text-center">
                            <img class="w-full" src="assets/images/u19_1.jpg" alt="Avatar">
                            <div class="mt-2 sm:mt-4">
                                <h3 class="text-sm font-medium sm:text-base lg:text-lg mb-2">
                                    Андрій Сергійович Макаренко
                                </h3>
                                <p class="text-xs sm:text-sm">
                                    Завуч ДЮСШ ФК Чернiгiв
                                </p>
                                <p class="text-xs sm:text-sm">
                                    +38 068 384 64 53
                                </p>
                            </div>
                        </div>
                        <!-- End Col -->
                    </div>
                    <!-- End Grid -->

                    <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                        <img class="mb-4 w-full" src="assets/images/sc1.jpg" alt="Avatar">
                    </div>
                    <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                        <img class="mb-4 w-full" src="assets/images/sc2.jpg" alt="Avatar">
                    </div>
                    <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                        <img class="mb-4 w-full" src="assets/images/sc3.jpg" alt="Avatar">
                    </div>
                    <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                        <img class="mb-4 w-full" src="assets/images/sc4.jpg" alt="Avatar">
                    </div>
                    <div class="mx-auto w-full text-center mb-4 md:mb-6 lg:mb-8">
                        <img class="mb-4 w-full" src="assets/images/sc5.jpg" alt="Avatar">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts"></script>