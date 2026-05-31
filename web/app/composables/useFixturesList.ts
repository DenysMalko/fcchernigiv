import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import FixturesList from '@/graphql/queries/fixturesList.gql'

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

export function useFixturesList() {
    const result = useQuery<{ matchesUnit: { nodes: MatchData[] } }>({
        query: FixturesList
    });

    const items = computed(() => result.data.value?.matchesUnit?.nodes ?? null)

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}