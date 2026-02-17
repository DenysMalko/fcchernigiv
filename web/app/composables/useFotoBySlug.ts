import type { Ref } from 'vue'
import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import PostBySlug from '@/graphql/queries/fotoBySlug.gql'

export type Post = {
    id: string
    slug: string
    title: string
    content: string
}

export function useFotoBySlug(slug: Ref<string>) {
    const result = useQuery<{ post: Post | null }>({
        query: PostBySlug,
        variables: computed(() => ({ slug: slug.value }))
    })

    const item = computed(() => result.data.value?.post ?? null)

    return { item, fetching: result.fetching, error: result.error }
}
