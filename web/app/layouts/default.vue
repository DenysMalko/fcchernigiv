<script setup lang="ts">
    import Header from '~/components/Header.vue'
    import Footer from '~/components/Footer.vue'
</script>

<template>
  <div class="min-h-dvh text-gray-900 flex flex-col">
    <Header />
    <main class="w-full mx-auto bg-[var(--bg)]">
      <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 sm:p-0 sm:py-6 md:px-6 lg:px-8 lg:py-10">
        <slot />
      </div>
    </main>
    <Footer />
  </div>
</template>
