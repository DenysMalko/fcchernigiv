<script setup lang="ts">
    import { useSiteSettings } from '#imports';
    
    const year = new Date().getFullYear()
    const { data } = useSiteSettings();
</script>

<template>
  <!-- Sponsors -->
  <section class="w-full mx-auto bg-[var(--header-bg)]">
    <div class="max-w-[96rem] w-full mx-auto text-center flex justify-center gap-4 sm:gap-8 p-4 md:p-6 lg:p-8">
      <span class="flex items-center">
        <a href="#">
          <img
            src="assets/images/logo_jako.png"
            alt="Jako"
            class="w-[100px] sm:w-[200px] h-auto block"
          />
        </a>
      </span>
      <span class="flex items-center">
        <a href="#">
          <img
            src="assets/images/logo_kip.png"
            alt="Jako"
            class="w-[100px] sm:w-[150px] h-auto block"
          />
        </a>
      </span>
      <span class="flex items-center px-4">
        <a href="#">
          <img
            src="assets/images/logo_collar_black.svg"
            alt="Jako"
            class="w-[50px] sm:w-[100px] h-auto block"
          />
        </a>
      </span>
      <span class="flex items-center px-4">
        <a href="#">
          <img
            src="assets/images/logo-uworld.svg"
            alt="Jako"
            class="w-[100px] sm:w-[200px] h-auto block"
          />
        </a>
      </span>
      <span class="flex items-center">
        <a href="#">
          <img
            src="assets/images/logo_qp.png"
            alt="Jako"
            class="w-[100px] sm:w-[150px] h-auto block"
          />
        </a>
      </span>
    </div>
  </section>
  
  <!-- Footer -->
  <footer class="w-full mx-auto border-t border-[var(--border)] bg-[var(--bg)">
    <div class="max-w-[96rem] w-full mx-auto p-4 md:p-6 lg:p-8">
      <!-- Grid -->
      <div class="block xl:grid grid-cols-1 xl:grid-cols-3 items-center gap-5 p-4 sm:p-0">
        <div class="text-center xl:text-left mb-4 xl:mb-0">
          <a class="flex-none text-sm font-semibold text-[var(--primary)] focus:outline-hidden" href="#" aria-label="Brand">
             {{ data?.copyrights }}
          </a>
        </div>
        <!-- End Col -->

        <ul class="text-center mb-4 xl:mb-0">
          <li class="sm:inline-block relative mb-4 sm:mb-0 sm:pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 sm:before:content-['|'] before:text-[var(--primary)]">
            <a class="inline-flex gap-x-2 text-sm text-[var(--primary)] hover:opacity-75 focus:opacity-75 transition-[opacity]" href="#">
              Новини
            </a>
          </li>
          <li class="sm:inline-block relative mb-4 sm:mb-0 sm:pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 sm:before:content-['|'] before:text-[var(--primary)]">
            <a class="inline-flex gap-x-2 text-sm text-[var(--primary)] hover:opacity-75 focus:opacity-75 transition-[opacity]" href="#">
              Контакти
            </a>
          </li>
          <li class="sm:inline-block relative mb-4 sm:mb-0 sm:pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 sm:before:content-['|'] before:text-[var(--primary)]">
            <a class="inline-flex gap-x-2 text-sm text-[var(--primary)] hover:opacity-75 focus:opacity-75 transition-[opacity]" href="#">
              Уболiвальникам
            </a>
          </li>
          <li class="sm:inline-block relative mb-4 sm:mb-0 sm:pe-8 last:pe-0 last-of-type:before:hidden before:absolute before:top-1/2 before:end-3 before:-translate-y-1/2 sm:before:content-['|'] before:text-[var(--primary)]">
            <a class="inline-flex gap-x-2 text-sm text-[var(--primary)] hover:opacity-75 focus:opacity-75 transition-[opacity]" href="#">
              Партнерам
            </a>
          </li>
        </ul>
        <!-- End Col -->

        <!-- Social Brands -->
        <div class="text-center xl:text-end mb-4 sm:mb-0">
          <a class="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none" href="#">
            <span class="inline-flex">
                <Icon name="entypo-social:instagram" size="24" class="w-10 h-10 text-[var(--primary)]" />
            </span>
          </a>
          <a class="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-full border border-transparent focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none" href="#">
            <span class="inline-flex">
                <Icon name="entypo-social:facebook" size="24" class="w-10 h-10 text-[var(--primary)]" />
            </span>
          </a>
        </div>
        <!-- End Social Brands -->
      </div>
      <!-- End Grid -->
    </div>
    
  </footer>
</template>
