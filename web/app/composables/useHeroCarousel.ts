import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import HeroCarousel from '@/graphql/queries/heroCarousel.gql'

export type HeroCard = {
    id: string
    slug: string
    title: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    tags?: { nodes?: [{ name: string }] }
}

export function useHeroCarousel(
    heroId: number[] = [1],
    first: number = 1
) {
    const result = useQuery<{ posts: { nodes: HeroCard[] } }>({
        query: HeroCarousel,
        variables: { heroId, first }
    })

    const items = computed(() => result.data.value?.posts?.nodes ?? [])

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}