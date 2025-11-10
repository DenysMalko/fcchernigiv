<template>
  
  <header class="border-b">
    <div class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="font-bold text-lg logo">FC Chernigiv</NuxtLink>

      <nav class="hidden sm:flex gap-6 text-sm">
        <NuxtLink to="/" class="hover:underline">Главная</NuxtLink>
        <NuxtLink to="/team" class="hover:underline">Команда</NuxtLink>
      </nav>

      <ThemeToggle />
    </div>
  </header>
</template>
