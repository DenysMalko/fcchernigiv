import type { Ref } from 'vue'
import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import PageByUri from '@/graphql/queries/pageByUri.gql'

export type Page = {
    id: string
    slug: string
    title: string
    date: string
    content: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
}

export function usePageByUri(uri: Ref<string>) {
    const result = useQuery<{ page: Page | null }>({
        query: PageByUri,
        variables: computed(() => ({ uri: uri.value }))
    })
    const ready = result.then(() => undefined)

    const item = computed(() => result.data.value?.page ?? null)

    return { item, fetching: result.fetching, error: result.error, ready }
}
