<script setup lang="ts">
import ErrorState from '~/components/common/ErrorState.vue'
import { ref, watch, nextTick, onBeforeUnmount, computed } from 'vue'
import { useTournamentList } from '~/composables/useTournamentList'
import SkeletonToggle from '../skeletons/SkeletonToggle.vue';

type PrelineWindow = Window & {
    HSSelect?: {
        getInstance: (element: HTMLSelectElement | null, isInstance?: boolean) => { destroy?: () => void } | null
    }
}

// Props
const props = defineProps<{
    modelValue?: string | null
}>()

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void
}>()

// Main data
const { items, fetching, error } = useTournamentList()

const selectEl = ref<HTMLSelectElement | null>(null)
const selectedValue = computed(() => props.modelValue ?? '')

function ensureSelectedValue() {
    const firstItem = items.value[0]
    if (!firstItem) return
    if (selectedValue.value && items.value.some((item) => item.slug === selectedValue.value)) return
    emit('update:modelValue', firstItem.slug)
}

function reinitPrelineSelect() {
    if (!selectEl.value) return

    const inst = (window as PrelineWindow).HSSelect?.getInstance(selectEl.value, true)
    if (inst?.destroy) inst.destroy();
    window.HSStaticMethods?.autoInit()
}

watch(
    () => items.value.length,
    async () => {
        ensureSelectedValue()
        await nextTick()
        if (selectEl.value && selectedValue.value) {
            selectEl.value.value = selectedValue.value
        }
        reinitPrelineSelect()
    },
    {
        immediate: true
    }
)

watch(
    selectedValue,
    async () => {
        await nextTick()
        if (selectEl.value && selectedValue.value) {
            selectEl.value.value = selectedValue.value
        }
        reinitPrelineSelect()
    }
)

onBeforeUnmount(() => {
    const inst = (window as PrelineWindow).HSSelect?.getInstance(selectEl.value, true)
    if (inst?.destroy) inst.destroy()
})
</script>

<template>
    <div class="tournament">
        <!-- STATE: loading -->
        <div v-if="fetching">
            <SkeletonToggle />
        </div>

        <!-- STATE: loading -->
        <ErrorState v-else-if="error" title="Сталася помилка" :message="error?.message || 'Спробуйте ще раз.'" :details="error?.message || ''" />

        <!-- STATE: success -->
        <!-- Select -->
        <div v-else class="relative inline-block">
            <select ref="selectEl" id="hs-pro-select-tournament" :value="selectedValue"
                @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)" data-hs-select='{
                                "placeholder": "Вибрати турнiр",
                                "toggleTag": "<button type=\"button\" aria-expanded=\"false\"><span class=\"me-2\" data-icon></span><span class=\"text-black\" data-title></span></button>",
                                "toggleClasses": "hs-select-disabled:pointer-events-none hs-select-disabled:opacity-50 relative py-1.5 ps-3 pe-7 inline-flex justify-center items-center text-start bg-[var(--header-bg)] text-black text-sm align-middle focus:outline-hidden before:absolute before:inset-0 before:z-1",
                                "dropdownClasses": "mt-2 z-50 w-50 start-0 p-1 space-y-0.5 bg-[var(--primary)] border border-black shadow-xl",
                                "optionClasses": "hs-selected:opacity-75 py-2 px-4 w-full text-sm text-black cursor-pointer hover:opacity-75 focus:outline-hidden focus:opacity-75",
                                "optionTemplate": "<div><div class=\"flex items-center\"><div class=\"me-2\" data-icon></div><div class=\"text-gray-800 dark:text-neutral-200\" data-title></div></div><div class=\"text-sm text-gray-500 dark:text-neutral-500\" data-description></div></div>",
                                "extraMarkup": "<div class=\"absolute top-1/2 end-2 cursor-pointer -translate-y-1/2\"><svg class=\"shrink-0 size-4 text-black\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></svg></div>"
                                }' class="hidden">

                <option v-for="item in items" :key="item?.id" :value="item?.slug">{{ item?.name }}</option>
            </select>
        </div>
        <!-- End Select -->
    </div>
</template>
