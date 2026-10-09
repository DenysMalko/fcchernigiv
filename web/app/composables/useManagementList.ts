import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import ManagementList from '@/graphql/queries/managementList.gql'

export type ManagerCard = {
    id: string
    title: string
    slug: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    manager: {
        managerPosition: string
    }
}

export function useManagementList() {
    const result = useQuery<{ managersUnit: { nodes: ManagerCard[] } }>({
        query: ManagementList,
    });

    const items = computed(() => result.data.value?.managersUnit?.nodes ?? [])
    const ready = result.then(() => undefined)

    return {
        items,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
