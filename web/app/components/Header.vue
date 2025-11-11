<template>
  
  <header class="border-b border-[var(--border)] bg-[var(--bg)]">
    <div class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="font-bold text-lg text-[var(--primary)]">FC Chernigiv</NuxtLink>

      <nav class="hidden sm:flex gap-6 text-sm">
        <NuxtLink to="/" class="text-[var(--primary)] hover:underline">Главная</NuxtLink>
        <NuxtLink to="/team" class="text-[var(--primary)] hover:underline">Команда</NuxtLink>
      </nav>

      <ThemeToggle />
    </div>
  </header>
</template>
