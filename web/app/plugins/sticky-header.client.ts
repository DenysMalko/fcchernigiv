export default defineNuxtPlugin((nuxtApp) => {
    let cleanup: (() => void) | undefined
    let initFrame: number | undefined

    const initStickyHeader = () => {
        cleanup?.()
        cleanup = undefined

        const header = document.getElementById('site-header')
        const sentinel = document.getElementById('header-sentinel')
        if (!header || !sentinel) return

        const stickyClasses = ['is-sticky', 'fixed', 'top-0', 'left-0', 'right-0']
        const hysteresis = 8
        let isSticky = false
        let baseHeight = 0
        let updateFrame: number | undefined

        const resetStyles = () => {
            header.classList.remove(...stickyClasses)
            header.style.height = ''
            sentinel.style.height = '0px'
        }

        const measureBaseHeight = () => {
            if (!isSticky) {
                baseHeight = Math.round(header.getBoundingClientRect().height)
            }
        }

        const applySticky = () => {
            if (isSticky || baseHeight === 0) return
            isSticky = true

            header.style.height = `${baseHeight}px`
            sentinel.style.height = `${baseHeight}px`
            header.classList.add('fixed', 'top-0', 'left-0', 'right-0')

            requestAnimationFrame(() => {
                if (!isSticky) return
                header.classList.add('is-sticky')
                header.style.height = ''
            })
        }

        const removeSticky = () => {
            if (!isSticky) return
            isSticky = false

            header.style.height = `${Math.round(header.getBoundingClientRect().height)}px`
            header.classList.remove(...stickyClasses)
            sentinel.style.height = '0px'

            requestAnimationFrame(() => {
                if (isSticky) return
                header.style.height = ''
                measureBaseHeight()
            })
        }

        const update = () => {
            updateFrame = undefined
            measureBaseHeight()

            if (sentinel.getBoundingClientRect().top <= -hysteresis) {
                applySticky()
            } else {
                removeSticky()
            }
        }

        const scheduleUpdate = () => {
            if (updateFrame !== undefined) return
            updateFrame = requestAnimationFrame(update)
        }

        const resizeObserver = new ResizeObserver(() => {
            if (!isSticky) measureBaseHeight()
            scheduleUpdate()
        })

        resetStyles()
        measureBaseHeight()
        scheduleUpdate()

        resizeObserver.observe(header)
        window.addEventListener('scroll', scheduleUpdate, { passive: true })
        window.addEventListener('resize', scheduleUpdate, { passive: true })

        cleanup = () => {
            if (updateFrame !== undefined) cancelAnimationFrame(updateFrame)
            resizeObserver.disconnect()
            window.removeEventListener('scroll', scheduleUpdate)
            window.removeEventListener('resize', scheduleUpdate)
            resetStyles()
        }
    }

    const scheduleInit = () => {
        if (initFrame !== undefined) cancelAnimationFrame(initFrame)

        initFrame = requestAnimationFrame(() => {
            initFrame = requestAnimationFrame(() => {
                initFrame = undefined
                initStickyHeader()
            })
        })
    }

    nuxtApp.hook('app:mounted', scheduleInit)
    nuxtApp.hook('page:finish', scheduleInit)

    import.meta.hot?.dispose(() => {
        if (initFrame !== undefined) cancelAnimationFrame(initFrame)
        cleanup?.()
    })
})
