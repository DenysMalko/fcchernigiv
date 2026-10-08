import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import CoachList from '@/graphql/queries/coachList.gql'

export type CoachCard = {
    id: string
    title: string
    slug: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    coach: {
        coachPosition: string
    }
}

export function useCoachList() {
    const result = useQuery<{ coachesUnit: { nodes: CoachCard[] } }>({
        query: CoachList,
    });

    const items = computed(() => result.data.value?.coachesUnit?.nodes ?? [])
    const ready = result.then(() => undefined)

    return {
        items,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
