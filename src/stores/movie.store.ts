import { defineStore } from 'pinia'
import { fetchTopTenMovies, fetchRandomMovie } from '@/services/movie.service'
import type { Movie } from '@/types/movie'

const MEDIA_BASE_URL = 'https://cinemaguide.skillbox.cc'
const PLACEHOLDER_URL = 'https://i.ibb.co/PZjWd1rX/item-12249-1716239266-736.jpg'

export const useMovieStore = defineStore('movie', {
  state: () => ({
    movies: [] as Movie[],
    randomHeroMovie: null as Movie | null,
    isLoading: false,
    error: null as string | null,
  }),
  getters: {
    topTenMovies: (state) => state.movies.slice(0, 10),
  },
  actions: {
    async loadMovies() {
      this.isLoading = true
      try {
        const fetchedMovies = await fetchTopTenMovies()

        this.movies = fetchedMovies.map((movie) => {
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
      } catch (err) {
        this.error = 'Не удалось загрузить фильмы.'
      } finally {
        this.isLoading = false
      }
    },
    async loadRandomMovie() {
      this.error = null
      const movie = await fetchRandomMovie()

      if (movie) {
        if (!movie.backdropUrl || movie.backdropUrl === null || movie.backdropUrl === '') {
          movie.backdropUrl = PLACEHOLDER_URL
        } else if (!movie.backdropUrl.startsWith('http')) {
          movie.backdropUrl = `${MEDIA_BASE_URL}${movie.backdropUrl}`
        }
      }
      this.randomHeroMovie = movie
    },
  },
})
