import 'preline/preline'

export default defineNuxtPlugin((nuxtApp) => {
    if (import.meta.client) {
        const root = document.documentElement

        const init = () => {
            root.classList.add('is-preline-init')
            window?.HSStaticMethods?.autoInit?.()
            requestAnimationFrame(() => {
                root.classList.remove('is-preline-init')
            })
        }
        nuxtApp.hook('app:mounted', init)
        nuxtApp.hook('page:finish', init)
    }
})
