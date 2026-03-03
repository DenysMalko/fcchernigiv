import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import SeasonList from '@/graphql/queries/seasonList.gql'

export type SeasonData = {
    id: string
    slug: string
    name: string
}

export function useSeasonList() {
    const result = useQuery<{ seasons: { nodes: SeasonData[] } }>({
        query: SeasonList
    });

    const items = computed(() => result.data.value?.seasons?.nodes || []);

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}
