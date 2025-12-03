declare module 'nuxt/schema' {
    interface AppConfig {
        wp: {
            categories: {
                news: number
                hero: number
                [key: string]: number
            }
        }
    }
}

export { }
