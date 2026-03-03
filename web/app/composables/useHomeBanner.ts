import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import HomeBanner from '@/graphql/queries/homeBanner.gql'

export type HomeBanner = {
    id: string
    title: string
    content: string
    excerpt: string
    slug: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
}

export function useHomeBanner(
    categoryIn: number[] = [9],
    first: number = 1
) {
    const result = useQuery<{ posts: { edges: { node: HomeBanner }[] }}>({
        query: HomeBanner,
        variables: {categoryIn, first}
    });

    const items = computed(() => result.data.value?.posts?.edges?.[0]?.node ?? null)
    
    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}