import uk from '~/locales/uk.json'
import en from '~/locales/en.json'

type Messages = typeof uk
const MESSAGES = { uk, en } as const

function getByPath(obj: any, path: string) {
    return path.split('.').reduce((acc, key) => acc?.[key], obj)
}

export function useI18nText() {
    const locale = useState<'uk' | 'en'>('locale', () => 'uk')

    const t = (key: string, fallback = key) => {
        const dict = MESSAGES[locale.value] as Messages
        return (getByPath(dict, key) as string | undefined) ?? fallback
    }

    return { locale, t }
}