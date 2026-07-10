import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { searchComics, type SearchResult } from '@/lib/content'
import { useLocale } from '@/lib/i18n'

export function SearchDialog() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const navigate = useNavigate()
  const { t, locale } = useLocale()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(prev => !prev)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setResults(searchComics(query))
    }, 150)
    return () => clearTimeout(timer)
  }, [query])

  const handleSelect = useCallback((result: SearchResult) => {
    setOpen(false)
    setQuery('')
    navigate({
      to: '/$countryId/$periodId/$comicId',
      params: {
        countryId: result.country.id,
        periodId: result.period.id,
        comicId: result.comic.id,
      },
    })
  }, [navigate])

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{t('search.placeholder')}</span>
        <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
          ⌘K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[550px] p-0 gap-0">
          <DialogHeader className="px-4 pt-4 pb-2">
            <DialogTitle className="sr-only">{t('search.title')}</DialogTitle>
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                className="border-0 shadow-none focus-visible:ring-0 px-0 h-8"
                autoFocus
              />
            </div>
          </DialogHeader>
          <div className="border-t max-h-[300px] overflow-y-auto">
            {query && results.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">
                {t('search.noResults')}
              </p>
            )}
            {results.map((result) => (
              <button
                key={`${result.country.id}-${result.period.id}-${result.comic.id}`}
                className="w-full text-left px-4 py-3 hover:bg-accent transition-colors border-b last:border-b-0 flex flex-col gap-1"
                onClick={() => handleSelect(result)}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">
                    {locale === 'en' ? result.comic.titleEn : result.comic.title}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{result.country.emoji} {locale === 'en' ? result.country.nameEn : result.country.name}</span>
                  <span>·</span>
                  <span>{locale === 'en' ? result.period.nameEn : result.period.name}</span>
                </div>
                <div className="flex gap-1 mt-1">
                  {(locale === 'en' ? result.comic.tagsEn || result.comic.tags : result.comic.tags).slice(0, 3).map(tag => (
                    <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
