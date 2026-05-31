import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import LastResults from '@/graphql/queries/lastResults.gql'

export type MatchData = {
    id: string
    slug: string
    title: string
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

export function useLastResults() {
    const result = useQuery<{ matchesUnit: { nodes: MatchData[] } }>({
        query: LastResults
    });

    const items = computed(() => result.data.value?.matchesUnit?.nodes ?? [])

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}