import 'preline/preline'

export default defineNuxtPlugin((nuxtApp) => {
    if (process.client) {
        const init = () => {
            // @ts-ignore
            window?.HSStaticMethods?.autoInit?.()
            console.log('INIT');
        }
        console.log('сразу после монтирования приложения');
        nuxtApp.hook('app:mounted', init)
        console.log('после каждой навигации Nuxt');
        nuxtApp.hook('page:finish', init)
    }
})
