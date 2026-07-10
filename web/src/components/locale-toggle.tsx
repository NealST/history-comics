import { Languages } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/lib/i18n'

export function LocaleToggle() {
  const { locale, setLocale, t } = useLocale()

  return (
    <Button
      variant="ghost"
      size="sm"
      className="h-9 gap-1.5"
      onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
    >
      <Languages className="h-4 w-4" />
      <span className="text-xs">{t('lang.toggle')}</span>
    </Button>
  )
}
