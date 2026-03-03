import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import TournamentList from '@/graphql/queries/tournamentList.gql'

export type TournamentData = {
    id: string
    slug: string
    name: string
}

export function useTournamentList() {
    const result = useQuery<{ tournaments: { nodes: TournamentData[] } }>({
        query: TournamentList
    });

    const items = computed(() => result.data.value?.tournaments?.nodes || []);

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}