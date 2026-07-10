import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getCountry, getPeriod } from '@/lib/content'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useLocale, useLocalizedField } from '@/lib/i18n'

export const Route = createFileRoute('/$countryId/$periodId/')({
  component: PeriodPage,
  loader: ({ params }) => {
    const country = getCountry(params.countryId)
    const period = getPeriod(params.countryId, params.periodId)
    if (!country || !period) throw notFound()
    return { country, period }
  },
})

function PeriodPage() {
  const { country, period } = Route.useLoaderData()
  const { t, locale } = useLocale()
  const l = useLocalizedField()

  return (
    <div className="container mx-auto px-4 py-8">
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
        <span className="text-foreground">{l(period, 'name', 'nameEn')}</span>
      </nav>

      {/* Header */}
      <section className="py-6 space-y-3">
        <h1 className="text-4xl font-bold">{l(period, 'name', 'nameEn')}</h1>
        <p className="text-sm text-muted-foreground">{period.nameEn} · {period.timeRange}</p>
        <p className="text-lg text-muted-foreground">{l(period, 'description', 'descriptionEn')}</p>
      </section>

      <Separator className="my-6" />

      {/* Comics Grid */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">
          {t('period.comicsList')}
          <Badge variant="secondary" className="ml-3">
            {t('home.comics', { count: period.comics.length })}
          </Badge>
        </h2>

        {period.comics.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-4">🎨</p>
            <p>{t('period.empty')}</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {period.comics.map(comic => (
              <Link
                key={comic.id}
                to="/$countryId/$periodId/$comicId"
                params={{
                  countryId: country.id,
                  periodId: period.id,
                  comicId: comic.id,
                }}
                className="block no-underline"
              >
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{l(comic, 'title', 'titleEn')}</CardTitle>
                    <CardDescription>{comic.titleEn}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      {l(comic, 'description', 'descriptionEn')}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {(locale === 'en' ? comic.tagsEn || comic.tags : comic.tags).map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
