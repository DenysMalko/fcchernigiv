<script setup lang="ts">
    useHead({
      title: 'Головна',
    });
    
    import HeroCarousel from '~/components/home/HeroCarousel.vue';
    import LatestNews from '~/components/news/LatestNews.vue';
    import HomeBanner from '~/components/home/HomeBanner.vue';
    import MatchCenter from '~/components/matches/MatchCenter.vue';
</script>

<template>

    <!-- Hero Carousel -->
    <HeroCarousel />
    <!-- End Hero Carousel -->

    <!-- Latest News -->
    <LatestNews />
    <!-- End Latest News -->

    <!-- Donate -->
    <HomeBanner />
    <!-- End Donate -->

    <!-- Match center -->
    <MatchCenter />
    <!-- End Match Center -->
    
</template>
