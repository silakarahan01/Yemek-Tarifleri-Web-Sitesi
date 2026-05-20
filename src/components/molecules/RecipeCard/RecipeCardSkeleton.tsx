import React from 'react'
import { Skeleton } from '@/components/atoms/Skeleton'

export const RecipeCardSkeleton = React.memo(() => (
  <div>
    <Skeleton className="aspect-[4/5] w-full" />
    <div className="pt-5">
      <Skeleton className="h-3 w-20 mb-3" />
      <Skeleton className="h-7 w-4/5" />
      <Skeleton className="h-7 w-3/5 mt-2" />
      <Skeleton className="h-3 w-1/2 mt-4" />
    </div>
  </div>
))

RecipeCardSkeleton.displayName = 'RecipeCardSkeleton'
export default RecipeCardSkeleton
