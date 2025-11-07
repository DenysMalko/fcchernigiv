<script setup lang="ts">
    import Header from '~/components/Header.vue'
    import Footer from '~/components/Footer.vue'
</script>

<template>
  <div class="min-h-dvh bg-gray-50 text-gray-900 flex flex-col">
    <Header />
    <main class="mx-auto max-w-6xl w-full px-4 py-8 flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>
