'use client'

import { Suspense, use, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRecipeDetailQuery } from '@/services/query/recipe.queries'
import { Skeleton } from '@/components/atoms/Skeleton'

const difficultyLabel: Record<string, string> = {
  easy: 'Kolay',
  medium: 'Orta',
  hard: 'Zor',
}

const categoryLabel: Record<string, string> = {
  breakfast: 'Kahvaltı',
  lunch: 'Öğle',
  dinner: 'Ana Yemek',
  dessert: 'Tatlı',
  soup: 'Çorba',
  salad: 'Salata',
  snack: 'Ara Sıcak',
}

function RecipeDetailContent({ id }: { id: string }) {
  const { data: recipe } = useRecipeDetailQuery(id)
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set())

  const toggleIng = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }
  const toggleStep = (n: number) => {
    setCheckedSteps((prev) => {
      const next = new Set(prev)
      next.has(n) ? next.delete(n) : next.add(n)
      return next
    })
  }

  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes

  return (
    <article className="relative" style={{ backgroundColor: 'var(--color-paper)' }}>
      {/* Üst breadcrumb */}
      <div className="container-edit py-6">
        <nav className="kicker" style={{ color: 'var(--color-ink-muted)' }}>
          <Link href="/recipes" className="link-edit">← Tarifler</Link>
        </nav>
      </div>

      {/* HERO — sol metin, sağ kare görsel */}
      <header className="container-edit pb-8 reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sol: kompakt metin yığını */}
          <div className="lg:col-span-7">
            <p className="kicker mb-5" style={{ color: 'var(--color-ember)' }}>
              {categoryLabel[recipe.categories[0]] ?? recipe.categories[0]}
            </p>
            <h1
              className="display text-balance"
              style={{
                fontSize: 'clamp(2.6rem, 6.5vw, 5.5rem)',
                lineHeight: 1,
                fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
              }}
            >
              {recipe.title}
            </h1>
            <p
              className="mt-6 max-w-xl"
              style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontSize: '1.15rem',
                lineHeight: 1.55,
                color: 'var(--color-ink-soft)',
              }}
            >
              {recipe.description}
            </p>

            {/* Meta strip — başlığın altında, dengeli boşluk */}
            <dl
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 pt-8"
              style={{ borderTop: '1px solid var(--color-rule)' }}
            >
              {[
                { label: 'Hazırlık', value: `${recipe.prepTimeMinutes} dk` },
                { label: 'Pişirme', value: `${recipe.cookTimeMinutes} dk` },
                { label: 'Porsiyon', value: `${recipe.servings} kişilik` },
                { label: 'Zorluk', value: difficultyLabel[recipe.difficulty] ?? recipe.difficulty },
              ].map((m) => (
                <div key={m.label}>
                  <dt className="kicker" style={{ color: 'var(--color-ink-muted)' }}>
                    {m.label}
                  </dt>
                  <dd
                    className="display mt-1"
                    style={{
                      fontSize: '1.4rem',
                      lineHeight: 1.1,
                      fontVariationSettings: '"opsz" 60, "SOFT" 50, "WONK" 0',
                    }}
                  >
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Sağ: kare görsel */}
          <div className="lg:col-span-5">
            <div
              className="relative aspect-square overflow-hidden"
              style={{ backgroundColor: 'var(--color-paper-deep)' }}
            >
              <Image
                src={recipe.imageUrl}
                alt={recipe.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                onError={(e) => {
                  const img = e.target as HTMLImageElement
                  if (!img.src.endsWith('/recipes/placeholder.svg')) {
                    img.src = '/recipes/placeholder.svg'
                  }
                }}
              />
              {/* Süre rozeti */}
              <div
                className="absolute top-4 left-4 px-3 py-2"
                style={{
                  backgroundColor: 'var(--color-paper-soft)',
                  borderLeft: '3px solid var(--color-ember)',
                }}
              >
                <span className="kicker" style={{ color: 'var(--color-ember)' }}>
                  Toplam {totalTime} dk
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* GÖVDE: malzemeler & adımlar */}
      <section className="container-edit pt-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
          {/* Malzemeler — sol sütun, sticky */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-8">
              <h2
                className="display mb-8"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  lineHeight: 1,
                }}
              >
                Malzemeler
              </h2>
              <ul className="flex flex-col">
                {recipe.ingredients.map((ing, i) => {
                  const isChecked = checked.has(ing.id)
                  return (
                    <li
                      key={ing.id}
                      className="py-3 flex items-baseline gap-4 group cursor-pointer"
                      style={{ borderBottom: '1px solid var(--color-rule)' }}
                      onClick={() => toggleIng(ing.id)}
                    >
                      <span
                        className="numeral flex-shrink-0"
                        style={{
                          fontSize: '0.95rem',
                          color: isChecked ? 'var(--color-ember)' : 'var(--color-ink-muted)',
                          fontWeight: isChecked ? 600 : 300,
                        }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="flex-1"
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '1.05rem',
                          textDecoration: isChecked ? 'line-through' : 'none',
                          color: isChecked ? 'var(--color-ink-muted)' : 'var(--color-ink)',
                          transition: 'all 200ms ease',
                        }}
                      >
                        <strong style={{ fontWeight: 600 }}>{ing.amount}</strong>{' '}
                        <span style={{ fontStyle: 'italic' }}>{ing.name}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>

              <p
                className="kicker mt-6"
                style={{ color: 'var(--color-ink-muted)' }}
              >
                Tıklayarak çentik atın
              </p>
            </div>
          </aside>

          {/* Hazırlanışı — sağ sütun */}
          <div className="lg:col-span-8">
            <h2
              className="display mb-12"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                lineHeight: 1,
              }}
            >
              Hazırlanışı
            </h2>

            <ol className="flex flex-col gap-12">
              {recipe.instructions.map((ins) => {
                const isDone = checkedSteps.has(ins.stepNumber)
                return (
                  <li
                    key={ins.stepNumber}
                    className="grid grid-cols-[auto_1fr] gap-6 md:gap-10 cursor-pointer"
                    onClick={() => toggleStep(ins.stepNumber)}
                  >
                    <span
                      className="numeral"
                      style={{
                        fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                        color: isDone ? 'var(--color-ink-muted)' : 'var(--color-ember)',
                        fontVariationSettings: '"opsz" 144, "SOFT" 80, "WONK" 1',
                        lineHeight: 0.85,
                        transition: 'color 250ms ease',
                      }}
                      aria-hidden="true"
                    >
                      {String(ins.stepNumber).padStart(2, '0')}
                    </span>
                    <p
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '1.2rem',
                        lineHeight: 1.6,
                        color: isDone ? 'var(--color-ink-muted)' : 'var(--color-ink)',
                        textDecoration: isDone ? 'line-through' : 'none',
                        transition: 'all 250ms ease',
                        paddingTop: '0.4rem',
                      }}
                    >
                      {ins.instruction}
                    </p>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Nutrition */}
      {recipe.nutrition && (
        <section
          className="py-16"
          style={{
            backgroundColor: 'var(--color-paper-deep)',
            borderTop: '1px solid var(--color-rule)',
            borderBottom: '1px solid var(--color-rule)',
          }}
        >
          <div className="container-edit">
          <h3
            className="display mb-10"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              lineHeight: 1,
            }}
          >
            Besin Değerleri{' '}
            <em
              className="display-italic"
              style={{ color: 'var(--color-ink-muted)', fontSize: '0.6em' }}
            >
              · porsiyon başı
            </em>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6">
            {[
              { label: 'Kalori', value: `${recipe.nutrition.calories}` },
              { label: 'Protein', value: `${recipe.nutrition.protein} g` },
              { label: 'Karbonhidrat', value: `${recipe.nutrition.carbs} g` },
              { label: 'Yağ', value: `${recipe.nutrition.fat} g` },
            ].map((n) => (
              <div
                key={n.label}
                className="pt-4"
                style={{ borderTop: '1px solid var(--color-rule)' }}
              >
                <p className="kicker" style={{ color: 'var(--color-ink-muted)' }}>
                  {n.label}
                </p>
                <p
                  className="display mt-2"
                  style={{
                    fontSize: '2rem',
                    lineHeight: 1,
                    fontVariationSettings: '"opsz" 144, "SOFT" 50, "WONK" 0',
                  }}
                >
                  {n.value}
                </p>
              </div>
            ))}
          </div>
          </div>
        </section>
      )}

      {/* Geri dön */}
      <section className="container-edit py-16 text-center">
        <Link href="/recipes" className="btn-ghost-edit">
          ← Tüm Tarifler
        </Link>
      </section>
    </article>
  )
}

export default function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <Suspense
      fallback={
        <div className="container-edit py-16">
          <Skeleton className="h-12 w-2/3 mb-6" />
          <Skeleton className="h-4 w-1/3 mb-12" />
          <Skeleton className="h-96 w-full" />
        </div>
      }
    >
      <RecipeDetailContent id={id} />
    </Suspense>
  )
}
