import type { Ref } from 'vue'
import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import PostBySlug from '@/graphql/queries/postBySlug.gql'

export type Post = {
    id: string
    slug: string
    title: string
    date: string
    content: string
    excerpt: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    categories?: { nodes?: { categoryId: number }[] }
}

export function usePostBySlug(slug: Ref<string>) {
    const result = useQuery<{ post: Post | null }>({
        query: PostBySlug,
        variables: computed(() => ({ slug: slug.value }))
    })
    const ready = result.then(() => undefined)

    const item = computed(() => result.data.value?.post ?? null)

    return { item, fetching: result.fetching, error: result.error, ready }
}
