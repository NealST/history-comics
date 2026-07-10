import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import zhMessages from '@/locales/zh.json'
import enMessages from '@/locales/en.json'

export type Locale = 'zh' | 'en'

const savedLocale = (typeof window !== 'undefined'
  ? localStorage.getItem('locale')
  : null) as Locale | null

i18n.use(initReactI18next).init({
  resources: {
    zh: { translation: zhMessages },
    en: { translation: enMessages },
  },
  lng: savedLocale || 'zh',
  fallbackLng: 'zh',
  interpolation: {
    escapeValue: false,
    prefix: '{',
    suffix: '}',
  },
})

export default i18n

/**
 * Drop-in replacement for the old `useLocale()` hook.
 * Returns { t, locale, setLocale } so call-sites stay unchanged.
 */
export function useLocale() {
  const { t, i18n: instance } = useTranslation()
  const locale = instance.language as Locale

  const setLocale = (newLocale: Locale) => {
    instance.changeLanguage(newLocale)
    localStorage.setItem('locale', newLocale)
    document.documentElement.lang = newLocale === 'zh' ? 'zh-CN' : 'en'
  }

  return { t, locale, setLocale }
}

/** Helper to get localized content field (name vs nameEn, etc.) */
export function useLocalizedField() {
  const { locale } = useLocale()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (obj: any, zhField: string, enField: string): string => {
    if (locale === 'en' && obj[enField]) return String(obj[enField])
    return String(obj[zhField])
  }
}
