import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import StaffList from '@/graphql/queries/staffList.gql'

export type StaffCard = {
    id: string
    title: string
    slug: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    staff: {
        staffPosition: string
    }
}

export function useStaffList() {
    const result = useQuery<{ staffsUnit: { nodes: StaffCard[] } }>({
        query: StaffList,
    });

    const items = computed(() => result.data.value?.staffsUnit?.nodes ?? [])
    const ready = result.then(() => undefined)

    return {
        items,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
