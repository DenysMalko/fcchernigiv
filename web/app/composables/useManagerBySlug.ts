import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import ManagerBySlug from '@/graphql/queries/managerBySlug.gql'

export type ManagerUnit = {
    id: string
    title: string
    slug: string
    content: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    manager: {
        managerBirthday: string
        managerInClub: string
        managerPlace: string
        managerPosition: string
    }
}

export function useManagerBySlug(slug: Ref<string>) {
    const result = useQuery<{ managerUnitBy: ManagerUnit }>({
        query: ManagerBySlug,
        variables: computed(() => ({ slug: slug.value }))
    });

    const item = computed(() => result.data.value?.managerUnitBy)
    const ready = result.then(() => undefined)

    return {
        item,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
