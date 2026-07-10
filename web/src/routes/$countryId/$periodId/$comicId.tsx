import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getCountry, getPeriod, getComic } from '@/lib/content'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useLocale, useLocalizedField } from '@/lib/i18n'

export const Route = createFileRoute('/$countryId/$periodId/$comicId')({
  component: ComicDetailPage,
  loader: ({ params }) => {
    const country = getCountry(params.countryId)
    const period = getPeriod(params.countryId, params.periodId)
    const comic = getComic(params.countryId, params.periodId, params.comicId)
    if (!country || !period || !comic) throw notFound()
    return { country, period, comic }
  },
})

function ComicDetailPage() {
  const { country, period, comic } = Route.useLoaderData()
  const { t, locale } = useLocale()
  const l = useLocalizedField()

  const storyContent = locale === 'en' ? (comic.storyEnMd || comic.storyMd) : comic.storyMd
  const tags = locale === 'en' ? (comic.tagsEn || comic.tags) : comic.tags

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground">{t('breadcrumb.home')}</Link>
        <span className="mx-2">/</span>
        <Link
          to="/$countryId"
          params={{ countryId: country.id }}
          className="hover:text-foreground"
        >
          {country.emoji} {l(country, 'name', 'nameEn')}
        </Link>
        <span className="mx-2">/</span>
        <Link
          to="/$countryId/$periodId"
          params={{ countryId: country.id, periodId: period.id }}
          className="hover:text-foreground"
        >
          {l(period, 'name', 'nameEn')}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{l(comic, 'title', 'titleEn')}</span>
      </nav>

      {/* Header */}
      <section className="py-6 space-y-3">
        <h1 className="text-3xl font-bold">{l(comic, 'title', 'titleEn')}</h1>
        <p className="text-sm text-muted-foreground">{comic.titleEn}</p>
        <p className="text-lg text-muted-foreground">{l(comic, 'description', 'descriptionEn')}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {tags.map(tag => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
          <Badge variant="outline">{comic.createdAt}</Badge>
        </div>
      </section>

      <Separator className="my-6" />

      {/* Comic Image */}
      <section className="py-8">
        {comic.hasImage ? (
          <div className="rounded-lg overflow-hidden border">
            <img
              src={`/content/${country.id}/${period.id}/${comic.id}/comic.png`}
              alt={l(comic, 'title', 'titleEn')}
              className="w-full"
            />
          </div>
        ) : (
          <div className="text-center py-16 border rounded-lg bg-muted/50">
            <p className="text-6xl mb-4">🎨</p>
            <p className="text-lg text-muted-foreground">{t('comic.drawing')}</p>
            <p className="text-sm text-muted-foreground mt-2">{t('comic.promptReady')}</p>
          </div>
        )}
      </section>

      {/* Story Background */}
      {storyContent && (
        <>
          <Separator className="my-6" />
          <section>
            <h2 className="text-2xl font-semibold mb-4">{t('comic.story')}</h2>
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <Markdown remarkPlugins={[remarkGfm]}>{storyContent}</Markdown>
            </div>
          </section>
        </>
      )}

      {/* Prompt */}
      {comic.promptMd && (
        <>
          <Separator className="my-6" />
          <section>
            <h2 className="text-2xl font-semibold mb-4">{t('comic.prompt')}</h2>
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <Markdown remarkPlugins={[remarkGfm]}>{comic.promptMd}</Markdown>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
