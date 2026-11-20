<script setup lang="ts">
const route = useRoute()

const firstSlug = computed(() => {
    const normalizedPath = route.path.replace(/^\/+|\/+$/g, '')
    const [slug] = normalizedPath.split('/')
    return slug ?? ''
})

const isActive = (slug: string) => firstSlug.value === slug

const closeMobileMenu = () => {
    if (typeof window === 'undefined' || window.innerWidth >= 640) return

    const menuToggler: HTMLElement = document.querySelector('.hs-collapse-toggle') as HTMLElement;;
    menuToggler?.click();
}

const onMenuClickCapture = (event: Event) => {
    const target = event.target as HTMLElement | null
    if (!target) return

    const link = target.closest('a[href]')
    if (!link) return

    closeMobileMenu()
}
</script>

<template>
    <div id="hs-navbar-basic-usage"
        class="px-2 sm:px-0 hidden hs-collapse overflow-hidden transition-all duration-300 basis-full sm:basis-auto sm:block sm:grow-0"
        aria-labelledby="hs-navbar-basic-usage-collapse" @click.capture="onMenuClickCapture">
        <div class="flex flex-col gap-y-3 sm:gap-y-0 my-5 sm:flex-row sm:items-center sm:justify-end sm:my-0 lg:ps-4">
            <NuxtLink to="/news" :class="{ active: isActive('news') }"
                class="text-base sm:px-3 sm:py-8 [.is-sticky_&]:sm:py-4 font-medium text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75"
                :aria-current="isActive('news') ? 'page' : undefined" data-slug="news">
                <span class="menu-item px-2"><span>Новини</span></span>
            </NuxtLink>

            <div data-slug="team"
                :class="['hs-dropdown sm:px-3 sm:py-8 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer', { active: isActive('team') }]">
                <button id="hs-mega-menu" type="button"
                    class="menu-item px-2 text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    <span>Команда</span>
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:delay-75 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute sm:before:-top-3 sm:before:inset-x-0 sm:before:h-3 sm:before:content-['']" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-3">
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/team/squad">
                                Гравці
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/team/coaches">
                                Тренерський склад
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/team/staff">
                                Персонал
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/team/junior">
                                ФК Чернiгiв U-19
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>

            <div data-slug="club"
                :class="['hs-dropdown sm:px-3 sm:py-8 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer', { active: isActive('club') }]">
                <button id="hs-mega-menu" type="button"
                    class="menu-item px-2 text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    <span>Клуб</span>
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:delay-75 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute sm:before:-top-3 sm:before:inset-x-0 sm:before:h-3 sm:before:content-['']" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-3">
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/club/management">
                                Менеджмент
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/club/donate">
                                FC Chernigiv Donate
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/club/history">
                                Iсторiя
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/club/symbol">
                                Символiка
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/club/stadion">
                                Стадiон
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/club/achievements">
                                Досягнення
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/club/contacts">
                                Контакти
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>

            <div data-slug="matches"
                :class="['hs-dropdown sm:px-3 sm:py-8 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer', { active: isActive('matches') }]">
                <button id="hs-mega-menu" type="button"
                    class="menu-item px-2 text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    <span>Сезон</span>
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:delay-75 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute sm:before:-top-3 sm:before:inset-x-0 sm:before:h-3 sm:before:content-['']" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-3">
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/matches/table">
                                Турнірна таблиця
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/matches/fixtures">
                                Календар
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/matches/results">
                                Результати матчів
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>

            <div data-slug="school"
                :class="['hs-dropdown sm:px-3 sm:py-8 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer', { active: isActive('school') }]">
                <button id="hs-mega-menu" type="button"
                    class="menu-item px-2 text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    <span>ДЮСШ</span>
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:delay-75 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute sm:before:-top-3 sm:before:inset-x-0 sm:before:h-3 sm:before:content-['']" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-4">
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school">
                                Про ДЮСШ ФК
                            </NuxtLink>
                        </div>
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-5">
                                ФК Чернiгiв U-5
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-6">
                                ФК Чернiгiв U-6
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-7">
                                ФК Чернiгiв U-7
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-8">
                                ФК Чернiгiв U-8
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-9">
                                ФК Чернiгiв U-9
                            </NuxtLink>
                        </div>
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-10">
                                ФК Чернiгiв U-10
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-11">
                                ФК Чернiгiв U-11
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-12">
                                ФК Чернiгiв U-12
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-13">
                                ФК Чернiгiв U-13
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-14">
                                ФК Чернiгiв U-14
                            </NuxtLink>
                        </div>
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-15">
                                ФК Чернiгiв U-15
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-16">
                                ФК Чернiгiв U-16
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-17">
                                ФК Чернiгiв U-17
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/school/u-18">
                                ФК Чернiгiв U-18
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>

            <div data-slug="media"
                :class="['hs-dropdown sm:px-3 sm:py-8 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer', { active: isActive('media') }]">
                <button id="hs-mega-menu" type="button"
                    class="menu-item px-2 text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    <span>Уболiвальникам</span>
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:delay-75 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute sm:before:-top-3 sm:before:inset-x-0 sm:before:h-3 sm:before:content-['']" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-2">
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/media/social">
                                Ми в соцмережах
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/media/tickets">
                                Квиткова програма
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/media/merch">
                                Наша атрибутика
                            </NuxtLink>
                        </div>
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/media/foto">
                                Фото
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/media/foto?catId=fotoSchool">
                                Фото ДЮСШ
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/media/video">
                                Вiдео
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>

            <div data-slug="partners"
                :class="['hs-dropdown sm:px-3 sm:py-8 [.is-sticky_&]:sm:py-4 [--strategy:static] sm:[--strategy:absolute] [--adaptive:none] sm:[--trigger:hover] [--auto-close:false] [--is-collapse:true] sm:[--is-collapse:false] cursor-pointer', { active: isActive('partners') }]">
                <button id="hs-mega-menu" type="button"
                    class="menu-item px-2 text-base cursor-pointer hs-dropdown-toggle flex items-center w-full text-black transition-[padding,opacity] duration-300 ease-out hover:opacity-75 font-medium focus:outline-hidden"
                    aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                    <span>Партнерам</span>
                </button>

                <div class="rounded-none hs-dropdown-menu
                sm:transition-[opacity,transform] sm:duration-150 sm:delay-75 sm:ease-out
                hs-dropdown-open:opacity-100 hs-dropdown-open:translate-y-0
                opacity-0 -translate-y-2
                w-full hidden z-10 sm:mt-2 top-full start-0 min-w-60
                bg-[var(--header-bg)]
                py-2 sm:px-2
                shadow-xl 
                shadow-yellow-800/20
                dark:shadow-zinc-800/20 
                before:absolute sm:before:-top-3 sm:before:inset-x-0 sm:before:h-3 sm:before:content-['']" role="menu" aria-orientation="vertical" aria-labelledby="hs-mega-menu">
                    <div class="sm:grid sm:grid-cols-2">
                        <div class="flex flex-col">
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/partners">
                                Нашi партнери
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/partners/possibilities">
                                Нашi можливостi
                            </NuxtLink>
                            <NuxtLink
                                class="flex items-center gap-x-3.5 py-2 px-3 text-sm text-black hover:opacity-75 focus:outline-hidden focus:opacity-75"
                                to="/partners/cooperation">
                                Спiвпраця з нами
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
