<script setup lang="ts">
import LastMatch from './LastMatch.vue';
import NextMatch from './NextMatch.vue';
import LastResults from './LastResults.vue';
import PageTitle from '../common/PageTitle.vue';

const { t } = useI18nText()
</script>

<template>
    <section id="match-center" class="match-center">
        <div
            class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8 lg:py-18">
            <div class="w-full text-left">
                <!-- Title -->
                <PageTitle :title="t('matches.match_center')" />
                <!-- End Title -->

                <!-- Grid -->
                <div class="grid xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">

                    <!-- Last Match -->
                    <LastMatch />
                    <!-- End Last Match -->

                    <!-- Next Match -->
                    <NextMatch />
                    <!-- End Next Match  -->

                    <!-- Last Results -->
                    <LastResults />
                    <!-- Last Results  -->

                </div>
                <!-- End Grid -->
            </div>
        </div>
    </section>
</template>
