<script setup lang="ts">
import TournamentToggle from '~/components/common/TournamentToggle.vue';
import SeasonToggle from '~/components/common/SeasonToggle.vue';
import Tabs from '~/components/matches/Tabs.vue';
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
                <Tabs />
                <!-- End Tabs -->

                <div class="flex justify-between mb-4">
                    <!-- Season Toggle -->
                    <TournamentToggle />
                    <!-- End Season Toggle -->

                    <!-- Season Toggle -->
                    <SeasonToggle />
                    <!-- End Season Toggle -->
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
