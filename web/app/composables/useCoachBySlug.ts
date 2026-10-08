import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import CoachBySlug from '@/graphql/queries/coachBySlug.gql'

export type CoachUnit = {
    id: string
    title: string
    slug: string
    content: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    coach: {
        coachBirthday: string
        coachInClub: string
        coachPlace: string
        coachPosition: string
    }
}

export function useCoachBySlug(slug: Ref<string>) {
    const result = useQuery<{ coachUnitBy: CoachUnit }>({
        query: CoachBySlug,
        variables: computed(() => ({ slug: slug.value }))
    });

    const item = computed(() => result.data.value?.coachUnitBy)
    const ready = result.then(() => undefined)

    return {
        item,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
