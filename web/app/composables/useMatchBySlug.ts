import type { Ref } from 'vue'
import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import MatchBySlug from '@/graphql/queries/matchBySlug.gql'

export type MatchData = {
    id: string
    slug: string
    title: string
    content: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    match?: {
        matchFinished?: boolean | null
        matchHomeAway: string[]
        matchOponent?: string
        matchPlace?: string
        matchScore?: string
        matchPenalties?: string
        matchDate?: string
        matchTime?: string
        matchOponentLogo?: { node?: { sourceUrl: string; altText?: string } } | null
    } | null
    tournaments?: { nodes?: { name: string }[] }
}

export function useMatchBySlug(slug: Ref<string>) {
    const result = useQuery<{ matchUnitBy: MatchData | null }>({
        query: MatchBySlug,
        variables: computed(() => ({ uri: `/match/${slug.value}/` }))
    })

    const item = computed(() => result.data.value?.matchUnitBy ?? null)
    const refetch = () => result.executeQuery({ requestPolicy: 'network-only' })
    const ready = result.then(() => undefined)

    return { item, fetching: result.fetching, error: result.error, refetch, ready }
}
