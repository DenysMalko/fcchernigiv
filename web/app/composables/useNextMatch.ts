import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import NextMatch from '@/graphql/queries/nextMatch.gql'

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

export function useNextMatch() {
    const result = useQuery<{ matchesUnit: { nodes: MatchData[] } }>({
        query: NextMatch
    });

    const item = computed(() => result.data.value?.matchesUnit?.nodes[0] ?? null)

    return {
        item,
        fetching: result.fetching,
        error: result.error

    }
}
