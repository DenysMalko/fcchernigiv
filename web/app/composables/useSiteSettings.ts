import { computed } from 'vue'
import { useQuery } from '@urql/vue'

import SITE_SETTINGS from '@/graphql/queries/siteSettings.gql'

export type SiteSettings = {
    copyrights: string,
    socialLinkInstagram: string,
    socialLinkFacebook: string,
    socialLinkYoutube: string
}

export function useSiteSettings() {
    const result = useQuery<{ page: { siteSettings: SiteSettings } | null }>({
        query: SITE_SETTINGS
    })
    const ready = result.then(() => undefined)

    const data = computed(() => result.data.value?.page?.siteSettings ?? null)

    return {
        data,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
