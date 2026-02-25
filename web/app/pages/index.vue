<script setup lang="ts">
import HeroCarousel from '~/components/home/HeroCarousel.vue';
import LatestNews from '~/components/home/LatestNews.vue';
import HomeBanner from '~/components/home/HomeBanner.vue';
import MatchCenter from '~/components/matches/MatchCenter.vue';

const requestUrl = useRequestURL()
const pageTitle = 'Головна'
const seoDescription = 'Офіційний сайт ФК Чернiгiв: новини, матчі, команда, турнірні таблиці та медіа.'
const canonicalUrl = new URL('/', requestUrl.origin).toString()

useHead({
    title: pageTitle,
    link: [
        { rel: 'canonical', href: canonicalUrl }
    ]
});
useSeoMeta({
    title: pageTitle,
    description: seoDescription,
    ogTitle: pageTitle,
    ogDescription: seoDescription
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
