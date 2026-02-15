import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import SquadBySlug from '@/graphql/queries/squadBySlug.gql'

export type SquadUnit = {
    id: string
    title: string
    slug: string
    content: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    player: {
        playerBirthday: string
        playerInClub: string
        playerNumber: string
        playerPlace: string
        playerPosition: string[]
    }
}

export function useSquadBySlug(slug: Ref<string>) {
    const result = useQuery<{ playerUnitBy: SquadUnit }>({
        query: SquadBySlug,
        variables: computed(() => ({ slug: slug.value }))
    });

    const item = computed(() => result.data.value?.playerUnitBy)

    return {
        item,
        fetching: result.fetching,
        error: result.error
    }
}
