export default defineNuxtPlugin(() => {
    // если нет сохранённого значения — берём системную
    if (!localStorage.getItem('theme')) {
        const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)').matches
        document.documentElement.setAttribute('data-theme', prefersLight ? 'light' : 'dark')
    }
})
