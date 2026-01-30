import apiClient from './api.service'
import type { Movie } from '@/types/movie'

export const fetchMovieById = async (id: string): Promise<Movie | null> => {
  try {
    const response = await apiClient.get<Movie>(`movie/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching movie with id ${id}:`, error)
    return null
  }
}

export const fetchTopTenMovies = async (): Promise<Movie[]> => {
  try {
    const response = await apiClient.get<Movie[]>('movie/top10')
    return response.data
  } catch (error) {
    console.error('Error fetching top 10 movies:', error)
    return []
  }
}

export const fetchRandomMovie = async (): Promise<Movie | null> => {
  try {
    const response = await apiClient.get<Movie>('movie/random')
    return response.data
  } catch (error) {
    console.error('Error fetching random movie:', error)
    return null
  }
}

export interface MoviePaginationResponse {
  data: Movie[]
  total: number
}

export const fetchMoviesByGenre = async (
  genreName: string,
  page: number = 1,
  limit: number = 10,
): Promise<Movie[]> => {
  try {
    const response = await apiClient.get<Movie[]>('movie', {
      params: {
        genre: genreName,
        page,
        count: limit,
      },
    })
    return response.data
  } catch (error) {
    console.error(`Error fetching movies for genre ${genreName}:`, error)
    return []
  }
}
