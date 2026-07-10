import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { useLocale } from '@/lib/i18n'
import { ThemeToggle } from '@/components/theme-toggle'
import { LocaleToggle } from '@/components/locale-toggle'
import { SearchDialog } from '@/components/search-dialog'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  const { t } = useLocale()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto flex h-14 items-center px-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <span>📚</span>
            <span>{t('site.title')}</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <SearchDialog />
            <LocaleToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4">
          {t('site.footer')}
        </div>
      </footer>
    </div>
  )
}
