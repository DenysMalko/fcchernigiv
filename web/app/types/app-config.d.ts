declare module 'nuxt/schema' {
    interface AppConfig {
        wp: {
            categories: {
                news: number
                hero: number
                homeBanner: number
                foto: number
                fotoSchool: number
                video: number
                [key: string]: number
            }
        }
    }
}

export { }
