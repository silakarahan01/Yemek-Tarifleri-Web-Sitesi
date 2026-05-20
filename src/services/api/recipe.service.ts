/**
 * RecipeService — statik veri kaynağı
 *
 * Bu proje artık veritabanı kullanmıyor: tarifler [src/data/recipes.ts](../data/recipes.ts)
 * dosyasından okunur. Tüm metodlar `Promise` döndürerek mevcut TanStack Query
 * hook'larının çağırma şeklini bozmaz.
 */

import {
  Recipe,
  RecipeListItem,
  RecipeListParams,
} from '@/types/recipe.types'
import { PaginatedResponse } from '@/types/api.types'
import { STATIC_RECIPES, getRecipeById as getStaticRecipeById } from '@/data/recipes'

function toListItem(r: Recipe): RecipeListItem {
  return {
    id: r.id,
    title: r.title,
    imageUrl: r.imageUrl,
    prepTimeMinutes: r.prepTimeMinutes,
    cookTimeMinutes: r.cookTimeMinutes,
    difficulty: r.difficulty,
    rating: r.rating,
    reviewCount: r.reviewCount,
    favoriteCount: r.favoriteCount,
  }
}

function applyFilters(items: Recipe[], params: RecipeListParams): Recipe[] {
  let result = [...items]

  if (params.search) {
    const q = params.search.toLocaleLowerCase('tr')
    result = result.filter(
      (r) =>
        r.title.toLocaleLowerCase('tr').includes(q) ||
        r.description.toLocaleLowerCase('tr').includes(q)
    )
  }

  if (params.categories?.length) {
    const wanted = new Set(params.categories)
    result = result.filter((r) => r.categories.some((c) => wanted.has(c)))
  }

  if (params.difficulty) {
    result = result.filter((r) => r.difficulty === params.difficulty)
  }

  if (params.maxPrepTime) {
    result = result.filter((r) => r.prepTimeMinutes <= params.maxPrepTime!)
  }

  switch (params.sortBy) {
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'popular':
      result.sort((a, b) => b.favoriteCount - a.favoriteCount)
      break
    case 'newest':
    default:
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
  }

  return result
}

export class RecipeService {
  static async getRecipes(
    params: RecipeListParams = {}
  ): Promise<PaginatedResponse<RecipeListItem>> {
    const page = params.page || 1
    const pageSize = params.pageSize || 20
    const filtered = applyFilters(STATIC_RECIPES, params)
    const start = (page - 1) * pageSize
    const slice = filtered.slice(start, start + pageSize)

    return {
      items: slice.map(toListItem),
      total: filtered.length,
      page,
      pageSize,
      hasMore: start + pageSize < filtered.length,
    }
  }

  static async getRecipeById(id: string): Promise<Recipe> {
    const recipe = getStaticRecipeById(id)
    if (!recipe) {
      throw new Error(`Tarif bulunamadı: ${id}`)
    }
    return recipe
  }

  static async searchRecipes(
    query: string,
    limit: number = 10
  ): Promise<RecipeListItem[]> {
    const filtered = applyFilters(STATIC_RECIPES, { search: query })
    return filtered.slice(0, limit).map(toListItem)
  }

  static async getTrendingRecipes(
    limit: number = 12
  ): Promise<RecipeListItem[]> {
    return [...STATIC_RECIPES]
      .sort((a, b) => b.favoriteCount - a.favoriteCount)
      .slice(0, limit)
      .map(toListItem)
  }
}
