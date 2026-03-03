import { computed, type Ref } from 'vue'
import { useQuery } from '@urql/vue'
import TableBySeasonTournament from '@/graphql/queries/tableBySeasonTournament.gql'

export type TableData = {
    id: string
    content: string
}

export function useTableView(tournament: Ref<string>, season: Ref<string>) {
    const result = useQuery<{ tablesUnit: { nodes: TableData[] } }>({
        query: TableBySeasonTournament,
        variables: computed(() => ({ tournament: tournament.value, season: season.value })),
        pause: computed(() => !tournament.value || !season.value)
    });

    const item = computed(() => result.data.value?.tablesUnit?.nodes[0] || null);

    return {
        item,
        fetching: result.fetching,
        error: result.error
    }
}
