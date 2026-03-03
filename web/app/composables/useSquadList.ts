import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import SquadList from '@/graphql/queries/squadList.gql'

export type SquadCard = {
    id: string
    title: string
    slug: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    player: {
        playerBirthday: string
        playerInClub: string
        playerNumber: string
        playerPlace: string
        playerPosition: string[]
    }
}

export function useSquadList() {
    const result = useQuery<{ squadsUnit: { nodes: SquadCard[] } }>({
        query: SquadList,
    });

    const items = computed(() => result.data.value?.squadsUnit?.nodes ?? [])

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}
