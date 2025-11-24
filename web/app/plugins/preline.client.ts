import 'preline/preline'

export default defineNuxtPlugin((nuxtApp) => {
    if (process.client) {
        const init = () => {
            // @ts-ignore
            window?.HSStaticMethods?.autoInit?.()
        }
        nuxtApp.hook('app:mounted', init)
        nuxtApp.hook('page:finish', init)
    }
})
