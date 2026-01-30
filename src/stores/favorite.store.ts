import { defineStore } from 'pinia'
import * as favoriteService from '@/services/favorite.service'
import type { Movie } from '@/types/movie'
import { useAuthStore } from './auth.store'

export const useFavoriteStore = defineStore('favorite', {
  state: () => ({
    favorites: [] as Movie[],
    isLoading: false,
    error: null as string | null,
  }),
  getters: {
    isFavorite:
      (state) =>
      (movieId: number): boolean => {
        return state.favorites.some((movie) => movie.id === movieId)
      },
  },
  actions: {
    async loadFavorites() {
      const authStore = useAuthStore()
      if (!authStore.isAuth) {
        this.favorites = []
        return
      }
      this.isLoading = true
      try {
        this.favorites = await favoriteService.fetchFavorites()
      } catch (err) {
        this.error = 'Не удалось загрузить избранные фильмы.'
      } finally {
        this.isLoading = false
      }
    },
    async toggleFavorite(movie: Movie) {
      const authStore = useAuthStore()
      if (!authStore.isAuth) {
        return
      }

      const exists = this.isFavorite(movie.id)
      try {
        if (exists) {
          await favoriteService.removeFromFavorites(movie.id)
          this.favorites = this.favorites.filter((m) => m.id !== movie.id)
        } else {
          await favoriteService.addToFavorites(movie.id)
          this.favorites.push(movie)
        }
      } catch (err) {
        this.error = 'Произошла ошибка при изменении списка избранного.'
      }
    },
    async removeFavorite(movieId: number) {
      await favoriteService.removeFromFavorites(movieId)
      this.favorites = this.favorites.filter((m) => m.id !== movieId)
    },
  },
})
