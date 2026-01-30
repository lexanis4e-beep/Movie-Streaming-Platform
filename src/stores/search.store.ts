import { defineStore } from 'pinia'
import type { Movie } from '@/types/movie'
import apiClient from '@/services/api.service'

const MEDIA_BASE_URL = 'https://cinemaguide.skillbox.cc'
const PLACEHOLDER_URL = 'https://i.ibb.co/PZjWd1rX/item-12249-1716239266-736.jpg'

let searchTimeout: ReturnType<typeof setTimeout> | null = null

export const useSearchStore = defineStore('search', {
  state: () => ({
    searchQuery: '' as string,
    searchResults: [] as Movie[],
    isLoading: false as boolean,
  }),
  getters: {
    formattedResults(): Movie[] {
      return this.searchResults.map((movie) => {
        const rating = movie.tmdbRating
        const formattedRating =
          typeof rating === 'number' && !isNaN(rating) && rating > 0
            ? rating.toFixed(1).replace('.', ',')
            : 'N/A'
        let colorClass = 'rating-unavailable'
        if (typeof rating === 'number' && !isNaN(rating) && rating > 0) {
          if (rating >= 8.6) colorClass = 'rating-yellow'
          else if (rating >= 6.3) colorClass = 'rating-green'
          else if (rating >= 4.3) colorClass = 'rating-gray'
          else colorClass = 'rating-red'
        }
        return {
          ...movie,
          displayRating: formattedRating,
        }
      })
    },
  },
  actions: {
    setQuery(query: string) {
      this.searchQuery = query
      if (query.length > 2) {
        this.performSearch(query)
      } else {
        this.searchResults = []
      }
    },
    async performSearch(query: string) {
      this.isLoading = true
      try {
        const response = await apiClient.get<Movie[]>('/movie', {
          params: {
            count: 5,
            title: query,
          },
        })

        if (query !== this.searchQuery.trim()) return
        this.searchResults = response.data.map((movie) => {
          const posterUrl =
            movie.posterUrl === null || movie.posterUrl === undefined || movie.posterUrl === ''
              ? PLACEHOLDER_URL
              : movie.posterUrl.startsWith('/')
                ? `${MEDIA_BASE_URL}${movie.posterUrl}`
                : movie.posterUrl

          return {
            ...movie,
            posterUrl: posterUrl,
          }
        })
      } catch (error) {
        console.error('Search error:', error)
        this.searchResults = []
      } finally {
        this.isLoading = false
      }
    },

    clearSearch() {
      this.searchQuery = ''
      this.searchResults = []
      if (searchTimeout) clearTimeout(searchTimeout)
      this.isLoading = false
    },
  },
})
