<template>
  <header class="border-b bg-white">
    <div class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="font-bold text-lg">FC Chernigiv</NuxtLink>

      <nav class="hidden sm:flex gap-6 text-sm">
        <NuxtLink to="/" class="hover:underline">Главная</NuxtLink>
        <NuxtLink to="/team" class="hover:underline">Команда</NuxtLink>
        <NuxtLink to="/matches" class="hover:underline">Матчи</NuxtLink>
        <NuxtLink to="/news" class="hover:underline">Новости</NuxtLink>
      </nav>
    </div>
  </header>
</template>
