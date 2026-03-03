import { computed } from 'vue'
import { useQuery } from '@urql/vue'

import GENERAL_SETTINGS from '@/graphql/queries/generalSettings.gql'

export type GeneralSettings = {
    title: string
    email: string
}

export function useGeneralSettings() {
    const result = useQuery<{ generalSettings: GeneralSettings }>({
        query: GENERAL_SETTINGS
    })

    const data = computed(() => result.data.value?.generalSettings ?? null)

    return {
        data,
        loading: result.fetching.value,
        error: result.error.value
    }
}