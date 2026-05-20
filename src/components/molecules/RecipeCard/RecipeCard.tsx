/**
 * RecipeCard — Magazine card
 *
 * Editorial yapı: image üstü "Nº" rozeti, altta serif başlık, mono metadata,
 * hover'da ember underline ve subtle image scale.
 */

'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { RecipeListItem, RecipeDifficulty } from '@/types/recipe.types'
import { RecipeCardSkeleton } from './RecipeCardSkeleton'

interface RecipeCardProps {
  recipe: RecipeListItem
  isLoading?: boolean
  /** Editorial numara, listede 01..23 */
  index?: number
}

const difficultyLabel: Record<RecipeDifficulty, string> = {
  [RecipeDifficulty.EASY]: 'Kolay',
  [RecipeDifficulty.MEDIUM]: 'Orta',
  [RecipeDifficulty.HARD]: 'Zor',
}

export const RecipeCard = React.memo<RecipeCardProps>(({ recipe, isLoading = false, index }) => {
  if (isLoading) return <RecipeCardSkeleton />

  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes
  const numeralText = index !== undefined ? String(index + 1).padStart(2, '0') : null

  return (
    <article className="group relative">
      <Link href={`/recipes/${recipe.id}`} className="block">
        {/* Image */}
        <div
          className="relative aspect-[4/5] overflow-hidden"
          style={{ backgroundColor: 'var(--color-paper-deep)' }}
        >
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
            onError={(e) => {
              const img = e.target as HTMLImageElement
              if (!img.src.endsWith('/recipes/placeholder.svg')) {
                img.src = '/recipes/placeholder.svg'
              }
            }}
          />
          {numeralText && (
            <span
              className="numeral absolute top-3 left-4"
              style={{
                fontSize: '2.5rem',
                color: 'var(--color-paper-soft)',
                textShadow: '0 1px 12px rgba(0,0,0,0.35)',
                fontVariationSettings: '"opsz" 144, "SOFT" 50, "WONK" 0',
              }}
              aria-hidden="true"
            >
              {numeralText}
            </span>
          )}
          {/* Köşe işareti */}
          <div
            className="absolute bottom-0 right-0 px-3 py-2"
            style={{
              backgroundColor: 'var(--color-ink)',
              color: 'var(--color-paper-soft)',
            }}
          >
            <span className="kicker" style={{ color: 'inherit', fontSize: '0.65rem' }}>
              {totalTime} dk
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="pt-5">
          <p
            className="kicker mb-2"
            style={{ color: 'var(--color-ember)' }}
          >
            {difficultyLabel[recipe.difficulty]}
          </p>
          <h3
            className="display text-balance"
            style={{
              fontSize: '1.7rem',
              lineHeight: 1.05,
              fontVariationSettings: '"opsz" 60, "SOFT" 80, "WONK" 0',
              transition: 'color 200ms ease',
            }}
          >
            {recipe.title}
          </h3>

          <div
            className="mt-3 flex items-center gap-4 kicker"
            style={{ color: 'var(--color-ink-muted)' }}
          >
            <span>★ {recipe.rating.toFixed(1)}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.reviewCount} yorum</span>
          </div>
        </div>
      </Link>
    </article>
  )
})

RecipeCard.displayName = 'RecipeCard'

export default RecipeCard
