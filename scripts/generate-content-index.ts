/**
 * Scans the content/ directory and generates a JSON index
 * that the frontend uses at build time.
 *
 * Reads meta.json, story.md, story.en.md, and prompt.md for each comic.
 *
 * Usage: npx tsx scripts/generate-content-index.ts
 */
import fs from 'node:fs'
import path from 'node:path'

const CONTENT_DIR = path.resolve(import.meta.dirname, '../content')
const OUTPUT_FILE = path.resolve(import.meta.dirname, '../web/src/generated/content-index.json')

interface ComicMeta {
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

interface PeriodMeta {
  id: string
  name: string
  nameEn: string
  timeRange: string
  description: string
  descriptionEn?: string
  order: number
  comics: ComicMeta[]
}

interface CountryMeta {
  id: string
  name: string
  nameEn: string
  emoji: string
  description: string
  descriptionEn?: string
  periods: PeriodMeta[]
}

function readJson(filePath: string) {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

function readFileOpt(filePath: string): string | undefined {
  if (!fs.existsSync(filePath)) return undefined
  return fs.readFileSync(filePath, 'utf-8')
}

function scanComics(periodDir: string): ComicMeta[] {
  const comics: ComicMeta[] = []
  const entries = fs.readdirSync(periodDir, { withFileTypes: true })

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('_')) continue
    const comicDir = path.join(periodDir, entry.name)
    const metaPath = path.join(comicDir, 'meta.json')
    if (!fs.existsSync(metaPath)) continue

    const meta = readJson(metaPath)
    const hasImage = fs.readdirSync(comicDir)
      .some(f => /\.(png|jpg|jpeg|webp|svg)$/i.test(f))

    const storyMd = readFileOpt(path.join(comicDir, 'story.md'))
    const storyEnMd = readFileOpt(path.join(comicDir, 'story.en.md'))
    const promptMd = readFileOpt(path.join(comicDir, 'prompt.md'))

    comics.push({ ...meta, hasImage, storyMd, storyEnMd, promptMd })
  }

  return comics.sort((a, b) => a.order - b.order)
}

function scanPeriods(countryDir: string, periodIds: string[]): PeriodMeta[] {
  const periods: PeriodMeta[] = []

  for (const periodId of periodIds) {
    const periodDir = path.join(countryDir, periodId)
    const metaPath = path.join(periodDir, '_meta.json')
    if (!fs.existsSync(metaPath)) continue

    const meta = readJson(metaPath)
    const comics = scanComics(periodDir)
    periods.push({ ...meta, comics })
  }

  return periods.sort((a, b) => a.order - b.order)
}

function scanCountries(): CountryMeta[] {
  const countries: CountryMeta[] = []
  const entries = fs.readdirSync(CONTENT_DIR, { withFileTypes: true })

  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const metaPath = path.join(CONTENT_DIR, entry.name, '_meta.json')
    if (!fs.existsSync(metaPath)) continue

    const meta = readJson(metaPath)
    const periods = scanPeriods(path.join(CONTENT_DIR, entry.name), meta.periods)
    countries.push({ ...meta, periods })
  }

  return countries
}

// Main
const index = scanCountries()
fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true })
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(index, null, 2))
const totalComics = index.reduce((s, c) => s + c.periods.reduce((ps, p) => ps + p.comics.length, 0), 0)
console.log(`✅ Generated content index: ${index.length} countries, ${index.reduce((s, c) => s + c.periods.length, 0)} periods, ${totalComics} comics`)
