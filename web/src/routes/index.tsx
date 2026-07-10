import { createFileRoute, Link } from '@tanstack/react-router'
import { getAllCountries, getTotalComicsCount } from '@/lib/content'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLocale, useLocalizedField } from '@/lib/i18n'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const countries = getAllCountries()
  const totalComics = getTotalComicsCount()
  const { t } = useLocale()
  const l = useLocalizedField()

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero */}
      <section className="text-center py-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          📚 {t('site.title')}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {t('site.subtitle')}
        </p>
        <div className="flex justify-center gap-4 pt-4 flex-wrap">
          <Badge variant="secondary" className="text-sm px-3 py-1">
            {t('home.countries', { count: countries.length })}
          </Badge>
          <Badge variant="secondary" className="text-sm px-3 py-1">
            {t('home.periods', { count: countries.reduce((sum, c) => sum + c.periods.length, 0) })}
          </Badge>
          <Badge variant="secondary" className="text-sm px-3 py-1">
            {t('home.comics', { count: totalComics })}
          </Badge>
        </div>
      </section>

      {/* Country Grid */}
      <section className="py-8">
        <h2 className="text-2xl font-semibold mb-6">{t('home.selectCountry')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map(country => (
            <Link
              key={country.id}
              to="/$countryId"
              params={{ countryId: country.id }}
              className="no-underline"
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <span className="text-3xl">{country.emoji}</span>
                    {l(country, 'name', 'nameEn')}
                  </CardTitle>
                  <CardDescription>{country.nameEn}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {l(country, 'description', 'descriptionEn')}
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline">
                      {t('home.periods', { count: country.periods.length })}
                    </Badge>
                    <Badge variant="outline">
                      {t('home.comics', { count: country.periods.reduce((sum, p) => sum + p.comics.length, 0) })}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
