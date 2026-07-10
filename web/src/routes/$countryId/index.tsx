import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getCountry } from '@/lib/content'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useLocale, useLocalizedField } from '@/lib/i18n'

export const Route = createFileRoute('/$countryId/')({
  component: CountryPage,
  loader: ({ params }) => {
    const country = getCountry(params.countryId)
    if (!country) throw notFound()
    return country
  },
})

function CountryPage() {
  const country = Route.useLoaderData()
  const { t } = useLocale()
  const l = useLocalizedField()

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground">{t('breadcrumb.home')}</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{country.emoji} {l(country, 'name', 'nameEn')}</span>
      </nav>

      {/* Header */}
      <section className="py-6 space-y-3">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <span className="text-5xl">{country.emoji}</span>
          {l(country, 'name', 'nameEn')}
        </h1>
        <p className="text-lg text-muted-foreground">{l(country, 'description', 'descriptionEn')}</p>
      </section>

      <Separator className="my-6" />

      {/* Timeline */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">{t('country.periods')}</h2>
        <div className="space-y-4">
          {country.periods.map((period) => (
            <Link
              key={period.id}
              to="/$countryId/$periodId"
              params={{ countryId: country.id, periodId: period.id }}
              className="block no-underline"
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{l(period, 'name', 'nameEn')}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {period.timeRange}
                    </Badge>
                  </div>
                  <CardDescription>{period.nameEn}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    {l(period, 'description', 'descriptionEn')}
                  </p>
                  <Badge variant="secondary">
                    {t('country.comicsCount', { count: period.comics.length })}
                  </Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
