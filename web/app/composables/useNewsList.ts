import type { Ref } from 'vue'
import { computed, ref, watch } from 'vue'
import { useQuery } from '@urql/vue'
import NewsList from '@/graphql/queries/newsList.gql'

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

type NewsEdge = {
    cursor: string;
    node: NewsCard
}

type NewsListData = {
    posts: {
        pageInfo: { hasNextPage: boolean; endCursor: string | null }
        edges: NewsEdge[]
    }
}

export function useNewsList(categoryIn: number[] = [2]) {
    const after = ref<string | null>(null)
    const pageSize = ref(9)
    const firstPageLoaded = ref(false)
    const items = ref<NewsCard[]>([])
    const endCursor = ref<string | null>(null)
    const hasNextPage = ref<boolean>(true)

    const seenIds = new Set<string>()

    const result = useQuery<NewsListData>({
        query: NewsList,
        variables: computed(() => ({
            categoryIn,
            first: pageSize.value,
            after: after.value
        }))
    })
    const ready = result.then(() => undefined)

    watch(
        () => result.data.value,
        (data) => {
            const edges = data?.posts?.edges ?? []
            for (const e of edges) {
                if (!seenIds.has(e.node.id)) {
                    seenIds.add(e.node.id)
                    items.value.push(e.node)
                }
            }

            endCursor.value = data?.posts?.pageInfo?.endCursor ?? null
            hasNextPage.value = !!data?.posts?.pageInfo?.hasNextPage

            if (!firstPageLoaded.value && items.value.length > 0) {
                firstPageLoaded.value = true
                pageSize.value = 9
            }
        },
        { immediate: true, flush: 'sync' }
    )

    function loadMore() {
        if (!hasNextPage.value) return
        if (!endCursor.value) return
        after.value = endCursor.value
    }

    return {
        items,
        fetching: result.fetching,
        error: result.error,
        hasNextPage,
        loadMore,
        ready
    }
}
