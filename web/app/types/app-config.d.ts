declare module 'nuxt/schema' {
    interface AppConfig {
        wp: {
            categories: {
                news: number
                hero: number
                homeBanner: number
                [key: string]: number
            }
        }
    }
}

export { }
