import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import LatestNews from '@/graphql/queries/latestNews.gql'

export type NewsCard = {
    id: string
    slug: string
    title: string
    date: string
    excerpt: string
    news?: {
        newsMini?: { node?: { sourceUrl: string; altText?: string } } | null
    } | null
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
}

export function useLatestNews(
    categoryIn: number[] = [2],
    categoryNotIn: number[] = [1],
    first: number = 3
) {
    const result = useQuery<{ posts: { nodes: NewsCard[] } }>({
        query: LatestNews,
        variables: { categoryIn, categoryNotIn, first }
    })

    const items = computed(() => result.data.value?.posts?.nodes ?? [])

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}
