import { computed, type Ref } from 'vue'
import { useQuery } from '@urql/vue'
import MatchesBySeasonTournament from '@/graphql/queries/matchesBySeasonTournament.gql'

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

export function useMatchesResultsView(tournament: Ref<string>, season: Ref<string>) {
    const result = useQuery<{ matchesUnit: { nodes: MatchData[] } }>({
        query: MatchesBySeasonTournament,
        variables: computed(() => ({ tournament: tournament.value, season: season.value })),
        pause: computed(() => !tournament.value || !season.value)
    });

    const items = computed(() => result.data.value?.matchesUnit?.nodes ?? [])

    return {
        items,
        fetching: result.fetching,
        error: result.error

    }
}