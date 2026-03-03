import type { Ref } from 'vue'
import { computed } from 'vue'
import { useQuery } from '@urql/vue'
import VideoList from '@/graphql/queries/videoList.gql'

export type VideoCard = {
    id: string
    slug: string
    title: string
    featuredImage?: { node?: { sourceUrl: string; altText?: string } } | null
    content: string
}

export function useVideoList(categoryIn: number[]) {
    const result = useQuery<{ posts: { nodes: VideoCard[] } }>({
        query: VideoList,
        variables: { categoryIn }
    });

    const items = computed(() => result.data.value?.posts?.nodes ?? []);

    return {
        items,
        fetching: result.fetching,
        error: result.error
    }
}