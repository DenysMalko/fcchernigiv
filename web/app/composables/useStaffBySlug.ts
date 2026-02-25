import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import StaffBySlug from '@/graphql/queries/staffBySlug.gql'

export type StaffUnit = {
    id: string
    title: string
    slug: string
    content: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    staff: {
        staffBirthday: string
        staffInClub: string
        staffPlace: string
        staffPosition: string
    }
}

export function useStaffBySlug(slug: Ref<string>) {
    const result = useQuery<{ staffUnitBy: StaffUnit }>({
        query: StaffBySlug,
        variables: computed(() => ({ slug: slug.value }))
    });

    const item = computed(() => result.data.value?.staffUnitBy)
    const ready = result.then(() => undefined)

    return {
        item,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
