/**
 * TanStack Query hook'ları — statik tarif verisi üzerinde
 *
 * Stack:
 * - useSuspenseQuery: Suspense ile detay sayfası
 * - useQuery: Normal liste / search / trending
 *
 * Veri kaynağı: [src/data/recipes.ts](../../data/recipes.ts)
 */

'use client'

import { useSuspenseQuery, useQuery } from '@tanstack/react-query'
import { RecipeService } from '@/services/api/recipe.service'
import { RecipeListParams } from '@/types/recipe.types'

export const recipeQueryKeys = {
  all: ['recipes'] as const,
  lists: () => [...recipeQueryKeys.all, 'list'] as const,
  list: (filters: RecipeListParams) =>
    [...recipeQueryKeys.lists(), { ...filters }] as const,
  details: () => [...recipeQueryKeys.all, 'detail'] as const,
  detail: (id: string) => [...recipeQueryKeys.details(), id] as const,
  search: () => [...recipeQueryKeys.all, 'search'] as const,
  searchQuery: (query: string) =>
    [...recipeQueryKeys.search(), { q: query }] as const,
  trending: () => [...recipeQueryKeys.all, 'trending'] as const,
}

const defaultOptions = {
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000,
  refetchOnWindowFocus: false,
  refetchInterval: false as const,
}

export function useRecipesQuery(params: RecipeListParams = {}) {
  return useQuery({
    queryKey: recipeQueryKeys.list(params),
    queryFn: () => RecipeService.getRecipes(params),
    ...defaultOptions,
  })
}

export function useRecipeDetailQuery(id: string) {
  return useSuspenseQuery({
    queryKey: recipeQueryKeys.detail(id),
    queryFn: () => RecipeService.getRecipeById(id),
    staleTime: 15 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })
}

export function useRecipeDetailQueryOptional(id: string) {
  return useQuery({
    queryKey: recipeQueryKeys.detail(id),
    queryFn: () => RecipeService.getRecipeById(id),
    staleTime: 15 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })
}

export function useSearchRecipesQuery(query: string, enabled = true) {
  return useQuery({
    queryKey: recipeQueryKeys.searchQuery(query),
    queryFn: () => RecipeService.searchRecipes(query, 20),
    enabled: enabled && query.length >= 2,
    ...defaultOptions,
  })
}

export function useTrendingRecipesQuery() {
  return useQuery({
    queryKey: recipeQueryKeys.trending(),
    queryFn: () => RecipeService.getTrendingRecipes(12),
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  })
}
