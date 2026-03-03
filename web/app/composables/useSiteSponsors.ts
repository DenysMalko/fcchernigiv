import { computed } from 'vue'
import { useQuery } from '@urql/vue'

import SITE_SPONSORS from '@/graphql/queries/siteSponsors.gql'

export type SiteSponsors = {
    content: string,
    date: string
}

export function useSiteSponsors() {
    const result = useQuery<{ page: SiteSponsors | null }>({
        query: SITE_SPONSORS
    })
    const ready = result.then(() => undefined)

    const data = computed(() => result.data.value?.page ?? null)

    return {
        data,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
