'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useRecipesQuery } from '@/services/query/recipe.queries'
import { RecipeCard } from '@/components/molecules/RecipeCard/RecipeCard'
import { RecipeCardSkeleton } from '@/components/molecules/RecipeCard/RecipeCardSkeleton'
import { RecipeCategory } from '@/types/recipe.types'

const CATEGORIES: { value: RecipeCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Tümü' },
  { value: 'breakfast', label: 'Kahvaltı' },
  { value: 'soup', label: 'Çorba' },
  { value: 'lunch', label: 'Öğle' },
  { value: 'dinner', label: 'Ana Yemek' },
  { value: 'salad', label: 'Salata' },
  { value: 'snack', label: 'Ara Sıcak' },
  { value: 'dessert', label: 'Tatlı' },
]

const SORT_OPTIONS = [
  { value: 'newest', label: 'En Yeni' },
  { value: 'rating', label: 'Puana Göre' },
  { value: 'popular', label: 'Popüler' },
] as const

const PAGE_SIZE = 9

function RecipesPageInner() {
  const params = useSearchParams()
  const urlCategory = params.get('category') as RecipeCategory | null
  const urlSearch = params.get('search') ?? ''

  const [search, setSearch] = useState(urlSearch)
  const [activeCategory, setActiveCategory] = useState<RecipeCategory | 'all'>(
    urlCategory ?? 'all'
  )
  const [sortBy, setSortBy] = useState<'newest' | 'rating' | 'popular'>('newest')
  const [page, setPage] = useState(1)

  useEffect(() => {
    if (urlSearch !== search) setSearch(urlSearch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlSearch])

  useEffect(() => {
    if (urlCategory && urlCategory !== activeCategory) setActiveCategory(urlCategory)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlCategory])

  // Filtre değiştiğinde sayfa 1'e dön
  useEffect(() => {
    setPage(1)
  }, [search, activeCategory, sortBy])

  const { data, isLoading } = useRecipesQuery({
    page,
    pageSize: PAGE_SIZE,
    search: search || undefined,
    categories: activeCategory !== 'all' ? [activeCategory] : undefined,
    sortBy,
  })

  const recipes = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  const goToPage = (n: number) => {
    const clamped = Math.max(1, Math.min(totalPages, n))
    setPage(clamped)
    // Sayfanın üstüne dön
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="relative" style={{ backgroundColor: 'var(--color-paper)' }}>
      {/* Hero başlık */}
      <section className="container-edit pt-12 md:pt-16 pb-10 flex items-end justify-between gap-6">
        <h1
          className="display"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            lineHeight: 1,
            fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
          }}
        >
          Antoloji
        </h1>
        <p className="kicker pb-3" style={{ color: 'var(--color-ink-muted)' }}>
          {total} tarif
        </p>
      </section>

      <hr className="rule-thin container-edit" />

      {/* Filtre stripi */}
      <section className="container-edit py-8 sticky top-0 z-10" style={{ backgroundColor: 'var(--color-paper)' }}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="kicker mr-2"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              Sıra:
            </span>
            {CATEGORIES.map((c) => (
              <button
                key={c.value}
                onClick={() => setActiveCategory(c.value)}
                data-active={activeCategory === c.value}
                className="chip-edit"
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            {/* Arama */}
            <div className="flex items-center gap-2 min-w-[200px]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--color-ink-muted)' }}>
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Bir tarif ara…"
                className="bg-transparent border-0 outline-none flex-1"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  fontSize: '0.95rem',
                  color: 'var(--color-ink)',
                  borderBottom: '1px solid var(--color-rule)',
                  paddingBottom: '0.3rem',
                }}
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="kicker bg-transparent outline-none cursor-pointer"
              style={{
                color: 'var(--color-ink)',
                borderBottom: '1px solid var(--color-rule)',
                paddingBottom: '0.3rem',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <hr className="rule-thin container-edit" />

      {/* Grid */}
      <section className="container-edit py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))}
          </div>
        ) : recipes.length === 0 ? (
          <div className="py-24 text-center">
            <p
              className="display-italic"
              style={{
                fontSize: '2rem',
                color: 'var(--color-ink-muted)',
              }}
            >
              Bu kriterlere uyan bir tarif bulunamadı.
            </p>
            <button
              onClick={() => {
                setSearch('')
                setActiveCategory('all')
              }}
              className="kicker link-edit mt-6 inline-block"
            >
              Filtreleri temizle →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {recipes.map((r, i) => (
              <div
                key={r.id}
                className="reveal"
                style={{ animationDelay: `${Math.min(i * 50, 400)}ms` }}
              >
                <RecipeCard recipe={r} index={(page - 1) * PAGE_SIZE + i} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {!isLoading && recipes.length > 0 && totalPages > 1 && (
        <section className="container-edit pb-24">
          <hr className="rule-thin mb-10" />
          <nav
            className="flex items-center justify-between gap-4 flex-wrap"
            aria-label="Sayfalar"
          >
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              className="kicker link-edit disabled:opacity-30 disabled:no-underline disabled:cursor-not-allowed"
              style={{ color: 'var(--color-ink)' }}
            >
              ← Önceki
            </button>

            <div className="flex items-center gap-2 md:gap-3">
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1
                const isActive = n === page
                return (
                  <button
                    key={n}
                    onClick={() => goToPage(n)}
                    aria-current={isActive ? 'page' : undefined}
                    className="numeral transition-colors"
                    style={{
                      fontSize: '1.6rem',
                      lineHeight: 1,
                      padding: '0.5rem 0.85rem',
                      color: isActive ? 'var(--color-paper-soft)' : 'var(--color-ink-muted)',
                      backgroundColor: isActive ? 'var(--color-ink)' : 'transparent',
                      fontVariationSettings: '"opsz" 144, "SOFT" 50, "WONK" 0',
                      cursor: 'pointer',
                    }}
                  >
                    {String(n).padStart(2, '0')}
                  </button>
                )
              })}
            </div>

            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              className="kicker link-edit disabled:opacity-30 disabled:no-underline disabled:cursor-not-allowed"
              style={{ color: 'var(--color-ink)' }}
            >
              Sonraki →
            </button>
          </nav>
        </section>
      )}
    </div>
  )
}

export default function RecipesPage() {
  return (
    <Suspense
      fallback={
        <div className="container-edit py-20">
          <div className="kicker">Yükleniyor…</div>
        </div>
      }
    >
      <RecipesPageInner />
    </Suspense>
  )
}
