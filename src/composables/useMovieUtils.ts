import { computed } from 'vue'
import type { Ref } from 'vue'
import type { Movie } from '@/types/movie'

export function useMovieUtils(movie: Ref<Movie | null | undefined>) {
  const ratingColorClass = computed(() => {
    const rating = movie.value?.tmdbRating
    if (typeof rating !== 'number' || isNaN(rating) || rating === 0) {
      return 'rating-unavailable'
    }
    if (rating >= 8.6) return 'rating-yellow'
    if (rating >= 6.3) return 'rating-green'
    if (rating >= 4.3) return 'rating-gray'
    return 'rating-red'
  })

  const formattedDuration = computed(() => {
    const runtime = movie.value?.runtime
    if (runtime && typeof runtime === 'number') {
      const hours = Math.floor(runtime / 60)
      const minutes = runtime % 60
      return `${hours}ч ${minutes > 0 ? `${minutes}м` : ''}`.trim()
    }
    return 'N/A'
  })

  const formattedRating = computed(() => {
    const rating = movie.value?.tmdbRating
    if (typeof rating === 'number' && !isNaN(rating) && rating > 0) {
      return rating.toFixed(1)
    }
    return 'N/A'
  })

  const formatCurrency = (amount: string | undefined): string => {
    if (!amount) return 'N/A'
    const numericString = amount.replace(/[^0-9]/g, '')
    const numberValue = parseInt(numericString, 10)
    if (isNaN(numberValue)) return amount
    return new Intl.NumberFormat('ru-RU').format(numberValue) + ' руб.'
  }

  return {
    ratingColorClass,
    formattedDuration,
    formattedRating,
    formatCurrency,
  }
}
