<template>
  <div id="header-sentinel" aria-hidden="true" class="h-px"></div>
  
  <header id="site-header" class="flex flex-wrap sm:justify-start sm:flex-nowrap z-50 w-full text-sm py-0 border-b border-[var(--border)] bg-[var(--header-bg)]">
    <nav class="max-w-[96rem] w-full mx-auto md:px-6 lg:px-8 sm:py-0 [.is-sticky_&]:sm:py-0 transition-[padding] duration-300 ease-out">
      <div class="relative px-4 py-4 sm:px-0 sm:py-0 sm:flex sm:items-center [&:has(.hs-dropdown.open)]:shadow-xl transition-[box-shadow] duration-300 ease-out
         sm:[&:has(.hs-dropdown:hover)]:shadow-xl
         sm:[&:has(.hs-dropdown:hover)]:shadow-zinc-800/50
         sm:dark:[&:has(.hs-dropdown:hover)]:shadow-yellow-800/50">
        <!-- LEFT cluster -->
        <div class="flex items-center gap-2 flex-none">
          <div class="flex items-center justify-between w-full">
            <NuxtLink 
              to="/" 
              class="flex-none font-bold text-lg text-[var(--primary)] sm:p-2"
              aria-label="FC Chernigiv"
              >
              <img
                src="assets/images/logo_black.svg"
                alt="FC Chernigiv"
                class="w-[48px] sm:w-[96px] h-auto [.is-sticky_&]:sm:w-[42px] transition-[width] duration-300 ease-out"
              />
            </NuxtLink>
            <div class="sm:hidden flex">
              <button type="button" class="hs-collapse-toggle p-2 inline-flex justify-center items-center gap-x-2 rounded-lg border border-[var(--border)] bg-white text-[var(--primary)] shadow-2xs hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-transparent dark:hover:bg-white/10 dark:focus:bg-white/10" id="hs-navbar-basic-usage-collapse" aria-expanded="false" aria-controls="hs-navbar-basic-usage" aria-label="Toggle navigation" data-hs-collapse="#hs-navbar-basic-usage">
                <svg class="hs-collapse-open:hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
                <svg class="hs-collapse-open:block hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
              <div class="sm:hidden">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>  
        <!-- RIGHT cluster -->
        <div class="ml-auto flex items-center gap-2 pr-2">
          <div id="hs-navbar-basic-usage" class="px-2 hidden hs-collapse overflow-hidden transition-all duration-300 basis-full sm:basis-auto sm:block sm:grow-0" aria-labelledby="hs-navbar-basic-usage-collapse">
            <div class="flex flex-col gap-y-3 sm:gap-y-0 mt-5 sm:flex-row sm:items-center sm:justify-end sm:mt-0 sm:ps-5">
              <NuxtLink to="/" class="text-base sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 font-medium text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75" aria-current="page">Новини</NuxtLink>

              <div class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button" class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden" aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                  Команда
                </button>

                <div class="rounded-none hs-dropdown-menu
                  sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                  hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                  opacity-0 -translate-y-2
                  w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                  bg-white py-2 sm:px-2 dark:bg-transparent
                  sm:bg-[var(--secondary)] sm:dark:bg-[var(--primary)]
                  sm:dark:border sm:dark:border-[var(--primary)]
                  dark:divide-neutral-700 shadow-xl shadow-zinc-800/20
                  dark:shadow-yellow-800/20 before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                  <div class="sm:grid sm:grid-cols-3">
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Керiвництво
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Склад
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-19
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button" class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden" aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                  Клуб
                </button>

                <div class="rounded-none hs-dropdown-menu
                  sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                  hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                  opacity-0 -translate-y-2
                  w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                  bg-white py-2 sm:px-2 dark:bg-transparent
                  sm:bg-[var(--secondary)] sm:dark:bg-[var(--primary)]
                  sm:dark:border sm:dark:border-[var(--primary)]
                  dark:divide-neutral-700 shadow-xl shadow-zinc-800/20
                  dark:shadow-yellow-800/20 before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                  <div class="sm:grid sm:grid-cols-3">
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        FC Chernigiv Donate
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Iсторiя
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Символiка
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Стадiон
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Структура
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Досягнення
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button" class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden" aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                  Сезон
                </button>

                <div class="rounded-none hs-dropdown-menu
                  sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                  hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                  opacity-0 -translate-y-2
                  w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                  bg-white py-2 sm:px-2 dark:bg-transparent
                  sm:bg-[var(--secondary)] sm:dark:bg-[var(--primary)]
                  sm:dark:border sm:dark:border-[var(--primary)]
                  dark:divide-neutral-700 shadow-xl shadow-zinc-800/20
                  dark:shadow-yellow-800/20 before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                  <div class="sm:grid sm:grid-cols-3">
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Турнірна таблиця
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Календар
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Результати матчів
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Архів
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button" class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden" aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                  ДЮСШ
                </button>

                <div class="rounded-none hs-dropdown-menu
                  sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                  hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                  opacity-0 -translate-y-2
                  w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                  bg-white py-2 sm:px-2 dark:bg-transparent
                  sm:bg-[var(--secondary)] sm:dark:bg-[var(--primary)]
                  sm:dark:border sm:dark:border-[var(--primary)]
                  dark:divide-neutral-700 shadow-xl shadow-zinc-800/20
                  dark:shadow-yellow-800/20 before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                  <div class="sm:grid sm:grid-cols-4">
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Про ДЮСШ ФК
                      </a>
                    </div>
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-5
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-6
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-7
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-8
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-9
                      </a>
                    </div>
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-10
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-11
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-12
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-13
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-14
                      </a>
                    </div>
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-15
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-16
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-17
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        ФК Чернiгiв U-18
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button" class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden" aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                  Уболiвальникам
                </button>

                <div class="rounded-none hs-dropdown-menu
                  sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                  hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                  opacity-0 -translate-y-2
                  w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                  bg-white py-2 sm:px-2 dark:bg-transparent
                  sm:bg-[var(--secondary)] sm:dark:bg-[var(--primary)]
                  sm:dark:border sm:dark:border-[var(--primary)]
                  dark:divide-neutral-700 shadow-xl shadow-zinc-800/20
                  dark:shadow-yellow-800/20 before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                  <div class="sm:grid sm:grid-cols-2">
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Ми в соцмережах
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Квиткова програма
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Наша атрибутика
                      </a>
                    </div>
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Фото
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Фото ДЮСШ
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Вiдео
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Архів
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="hs-dropdown sm:px-3 sm:py-10 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer">
                <button id="hs-mega-menu" type="button" class="text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden" aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                  Партнерам
                </button>

                <div class="rounded-none hs-dropdown-menu
                  sm:transition-[opacity,transform] sm:duration-150 sm:ease-out
                  hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                  opacity-0 -translate-y-2
                  w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                  bg-white py-2 sm:px-2 dark:bg-transparent
                  sm:bg-[var(--secondary)] sm:dark:bg-[var(--primary)]
                  sm:dark:border sm:dark:border-[var(--primary)]
                  dark:divide-neutral-700 shadow-xl shadow-zinc-800/20
                  dark:shadow-yellow-800/20 before:absolute" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                  <div class="sm:grid sm:grid-cols-2">
                    <div class="flex flex-col">
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Нашi партнери
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Нашi можливостi
                      </a>
                      <a class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-zink-800 hover:opacity-75 focus:outline-hidden focus:bg-gray-100 dark:text-[var(--primary)] sm:dark:text-[var(--secondary)]" href="#">
                        Спiвпраця з нами
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Partners -->
          <div class="partners hidden xl:inline-flex items-center gap-3 px-4 border-x border-black flex-none whitespace-nowrap">
            <!-- StarLife logo -->
            <img
                src="assets/images/logo_star_life_black.svg"
                alt="Star Life"
                class="h-8 md:h-10 w-auto max-w-full object-contain shrink-0"
              />
            <!-- Collar logo -->
            <img
                src="assets/images/logo_collar_black.svg"
                alt="Star Life"
                class="h-8 md:h-10 w-auto max-w-full object-contain shrink-0"
              />
          </div>
          <!-- Theme Switcher -->
          <div class="hidden sm:block">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  </header>
  
</template>
