export default defineNuxtPlugin((nuxtApp) => {
    if (import.meta.server) return

    const initStickyHeader = () => {
        const header = document.getElementById('site-header')
        const sentinel = document.getElementById('header-sentinel') as HTMLDivElement | null
        if (!header || !sentinel) return

        let isSticky = false
        let baseH = 0
        const HYSTERESIS = 8

        const measureBase = () => {
            // меряем ТОЛЬКО в обычном (не sticky) состоянии
            if (!isSticky) {
                // getBoundingClientRect точнее при динамических паддингах
                baseH = Math.round(header.getBoundingClientRect().height)
            }
        }

        const lockHeight = (h: number) => {
            header.style.height = `${h}px`
        }
        const unlockHeight = () => {
            header.style.height = ''
        }

        const applySticky = () => {
            if (isSticky) return
            isSticky = true

            // 1) зафиксировать текущую высоту «большой» шапки
            lockHeight(baseH)

            // 2) поставить прокладку (sentinel)
            sentinel.style.height = `${baseH}px`

            // 3) сделать шапку фиксированной
            header.classList.add('fixed', 'top-0', 'left-0', 'right-0')

            // 4) на следующий кадр включить компактные классы и отпустить высоту
            requestAnimationFrame(() => {
                header.classList.add('is-sticky')
                unlockHeight()
            })
        }

        const removeSticky = () => {
            if (!isSticky) return
            isSticky = false

            // 1) зафиксировать текущую (компактную) высоту перед снятием фиксации
            const compactH = Math.round(header.getBoundingClientRect().height)
            lockHeight(compactH)

            // 2) убрать компактные классы
            header.classList.remove('is-sticky')

            // 3) снять фикс-позиционирование
            header.classList.remove('fixed', 'top-0', 'left-0', 'right-0')

            // 4) убрать прокладку
            sentinel.style.height = '0px'

            // 5) на следующий кадр отпустить высоту — вернёмся к «большой»
            requestAnimationFrame(() => {
                unlockHeight()
            })
        }

        const shouldStick = () => {
            const top = sentinel.getBoundingClientRect().top
            return top <= -HYSTERESIS
        }

        const update = () => {
            measureBase()
            if (shouldStick()) applySticky()
            else removeSticky()
        }

        // старт: гарантируем «НЕ sticky»
        header.classList.remove('is-sticky', 'fixed', 'top-0', 'left-0', 'right-0')
        sentinel.style.height = '0px'
        requestAnimationFrame(() => {
            measureBase()
            update()
        })

        const onScroll = () => update()
        const onResize = () => {
            if (!isSticky) measureBase()
            update()
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onResize, { passive: true })
    }

    nuxtApp.hook('app:mounted', initStickyHeader)
})
