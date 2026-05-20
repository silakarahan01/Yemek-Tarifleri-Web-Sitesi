'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTrendingRecipesQuery } from '@/services/query/recipe.queries'
import { RecipeCard } from '@/components/molecules/RecipeCard/RecipeCard'
import { RecipeCardSkeleton } from '@/components/molecules/RecipeCard/RecipeCardSkeleton'

export default function HomePage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const { data: trending, isLoading } = useTrendingRecipesQuery()

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/recipes?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <div className="relative" style={{ backgroundColor: 'var(--color-paper)' }}>
      {/* ============================================================ */}
      {/* HERO — editorial cover                                       */}
      {/* ============================================================ */}
      <section className="container-edit pt-10 md:pt-16 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          {/* Sol: tipografi */}
          <div className="lg:col-span-7 reveal">
            <h1
              className="display"
              style={{
                fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
                lineHeight: 1.02,
                fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
              }}
            >
              Anadolu mutfağının{' '}
              <em
                className="display-italic"
                style={{ color: 'var(--color-ember)' }}
              >
                yirmi üç klasiği
              </em>
              .
            </h1>

            <p
              className="mt-8 max-w-xl reveal reveal-delay-2"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.15rem',
                lineHeight: 1.55,
                color: 'var(--color-ink-soft)',
              }}
            >
              Menemen&apos;den baklavaya, kuzu tandırdan cacığa — ev mutfağı
              için derlenmiş bir antoloji.
            </p>

            {/* Arama */}
            <form
              onSubmit={onSearch}
              className="mt-10 max-w-lg reveal reveal-delay-3 flex items-end gap-4"
            >
              <div className="flex-1">
                <label
                  htmlFor="hero-search"
                  className="kicker block mb-2"
                  style={{ color: 'var(--color-ink-muted)' }}
                >
                  Bir Tarif Ara
                </label>
                <input
                  id="hero-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Menemen, mantı, baklava…"
                  className="input-edit"
                />
              </div>
              <button type="submit" className="btn-ember">
                Ara
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>

          {/* Sağ: kapak görseli — antolojiye link */}
          <div className="lg:col-span-5 reveal reveal-delay-2 relative">
            <Link
              href="/recipes"
              className="block group"
              aria-label="Antolojiye git"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/recipes/anasayfa.png"
                  alt="Anadolu mutfağı antolojisi"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement
                    if (!img.src.endsWith('/recipes/placeholder.svg')) {
                      img.src = '/recipes/placeholder.svg'
                    }
                  }}
                />
              </div>
              {/* Caption — sade */}
              <div
                className="mt-4 pl-4"
                style={{ borderLeft: '2px solid var(--color-ember)' }}
              >
                <p className="kicker mb-1" style={{ color: 'var(--color-ember)' }}>
                  Kapak
                </p>
                <p
                  className="display-italic"
                  style={{
                    fontSize: '1.25rem',
                    color: 'var(--color-ink)',
                    lineHeight: 1.2,
                    transition: 'color 200ms ease',
                  }}
                >
                  Antolojiye Geç →
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THIS WEEK — trending grid                                    */}
      {/* ============================================================ */}
      <section className="container-edit pt-16 pb-20" style={{ borderTop: '1px solid var(--color-rule)' }}>
        <div className="flex items-end justify-between mb-12">
          <h2
            className="display"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.4rem)',
              lineHeight: 1,
              fontVariationSettings: '"opsz" 144, "SOFT" 80, "WONK" 1',
            }}
          >
            Öne Çıkanlar
          </h2>
          <Link href="/recipes" className="hidden md:inline-block kicker link-edit">
            Tümünü Gör →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <RecipeCardSkeleton key={i} />)
            : (trending ?? []).slice(0, 4).map((r, i) => (
                <div
                  key={r.id}
                  className="reveal"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <RecipeCard recipe={r} index={i} />
                </div>
              ))}
        </div>

        <div className="mt-12 md:hidden text-center">
          <Link href="/recipes" className="kicker link-edit">
            Tüm Antolojiyi Gör →
          </Link>
        </div>
      </section>
    </div>
  )
}
