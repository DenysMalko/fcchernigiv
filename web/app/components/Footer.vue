<script setup lang="ts">
    const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t bg-white">
    <div class="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-gray-500">
      © {{ year }} FC Chernigiv • Сделано на Nuxt
    </div>
  </footer>
</template>
