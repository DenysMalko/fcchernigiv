<script setup lang="ts">
import HeroCarousel from '~/components/home/HeroCarousel.vue';
import LatestNews from '~/components/news/LatestNews.vue';
import HomeBanner from '~/components/home/HomeBanner.vue';
import MatchCenter from '~/components/matches/MatchCenter.vue';

// Page title
useHead({
    title: 'Головна',
});
</script>

<template>
    <!-- Hero Carousel -->
    <HeroCarousel />
    <!-- END Hero Carousel -->

    <!-- Latest News -->
    <LatestNews />
    <!-- END Latest News -->

    <!-- Donate -->
    <HomeBanner />
    <!-- END Donate -->

    <!-- Match center -->
    <MatchCenter />
    <!-- END Match Center -->
</template>
