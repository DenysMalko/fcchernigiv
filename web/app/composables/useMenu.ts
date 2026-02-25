import { computed } from 'vue'
import { useQuery } from '@urql/vue'

import SITE_MENU from '@/graphql/queries/siteMenu.gql'

export type SiteMenuItem = {
    label: string
    uri: string
}

export type SiteMenu = {
    menus: {
        edges: {
            node: {
                menuItems: {
                    edges: {
                        node: SiteMenuItem
                    }[]
                }
            }
        }[]
    }
}

export function useMenu(
    menuSlug: String
) {
    const result = useQuery<SiteMenu>({
        query: SITE_MENU,
        variables: { menuSlug }
    })
    const ready = result.then(() => undefined)

    const items = computed(() => result.data.value?.menus?.edges.flatMap(menuEdge => menuEdge.node.menuItems.edges.map(itemEdge => itemEdge.node)) ?? [])

    return {
        items,
        fetching: result.fetching,
        error: result.error,
        ready
    }
}
