import type { Ref } from 'vue'
import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import FotoList from '@/graphql/queries/fotoList.gql'

export type FotoCard = {
    id: string
    slug: string
    title: string
    date: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
}

export function useFotoList(categoryIn: Ref<number[]>) {
    const result = useQuery<{ posts: { nodes: FotoCard[] } }>({
        query: FotoList,
        variables: computed(() => ({
            categoryIn: categoryIn.value
        }))
    });

    const items = computed(() => result.data.value?.posts?.nodes ?? []);

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}