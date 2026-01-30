import { defineStore } from 'pinia'
import { fetchGenres } from '@/services/genre.service'
import type { Genre } from '@/types/movie'

export const useGenreStore = defineStore('genre', {
  state: () => ({
    genres: [] as Genre[],
    isLoading: false,
    selectedGenreId: null as string | null,
  }),
  actions: {
    async loadGenres() {
      if (this.genres.length > 0) return
      this.isLoading = true
      try {
        const genreNames = await fetchGenres()

        this.genres = genreNames.map((name, index) => {
          return {
            id: index + 1,
            name: name,
          }
        })
      } catch (error) {
        console.error('Failed to load genres:', error)
      } finally {
        this.isLoading = false
      }
    },
    setSelectedGenreId(id: string | null) {
      this.selectedGenreId = id
    },
  },
})
