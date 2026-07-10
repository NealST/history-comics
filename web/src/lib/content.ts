import contentIndex from '@/generated/content-index.json'

export interface ComicMeta {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn?: string
  order: number
  tags: string[]
  tagsEn?: string[]
  createdAt: string
  hasImage: boolean
  storyMd?: string
  storyEnMd?: string
  promptMd?: string
}

export interface PeriodMeta {
  id: string
  name: string
  nameEn: string
  timeRange: string
  description: string
  descriptionEn?: string
  order: number
  comics: ComicMeta[]
}

export interface CountryMeta {
  id: string
  name: string
  nameEn: string
  emoji: string
  description: string
  descriptionEn?: string
  periods: PeriodMeta[]
}

const countries = contentIndex as CountryMeta[]

export function getAllCountries(): CountryMeta[] {
  return countries
}

export function getCountry(countryId: string): CountryMeta | undefined {
  return countries.find(c => c.id === countryId)
}

export function getPeriod(countryId: string, periodId: string): PeriodMeta | undefined {
  const country = getCountry(countryId)
  return country?.periods.find(p => p.id === periodId)
}

export function getComic(countryId: string, periodId: string, comicId: string): ComicMeta | undefined {
  const period = getPeriod(countryId, periodId)
  return period?.comics.find(c => c.id === comicId)
}

export function getTotalComicsCount(): number {
  return countries.reduce(
    (sum, country) => sum + country.periods.reduce(
      (pSum, period) => pSum + period.comics.length, 0
    ), 0
  )
}

export interface SearchResult {
  comic: ComicMeta
  country: CountryMeta
  period: PeriodMeta
}

export function searchComics(query: string): SearchResult[] {
  if (!query.trim()) return []
  const q = query.toLowerCase()
  const results: SearchResult[] = []

  for (const country of countries) {
    for (const period of country.periods) {
      for (const comic of period.comics) {
        const searchable = [
          comic.title, comic.titleEn,
          comic.description, comic.descriptionEn || '',
          ...comic.tags, ...(comic.tagsEn || []),
        ].join(' ').toLowerCase()

        if (searchable.includes(q)) {
          results.push({ comic, country, period })
        }
      }
    }
  }

  return results
}
