<script setup lang="ts">
    import Header from '~/components/layout/Header.vue'
    import Footer from '~/components/layout/Footer.vue'
</script>

<template>
  <div class="min-h-dvh text-gray-900 flex flex-col">
    <Header />
    <main class="w-full mx-auto bg-[var(--bg)]">
      <slot />
    </main>
    <Footer />
  </div>
</template>
