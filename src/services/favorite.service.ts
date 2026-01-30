import apiClient from './api.service'
import type { Movie } from '@/types/movie'

export const fetchFavorites = async (): Promise<Movie[]> => {
  const response = await apiClient.get<Movie[]>('/favorites')
  return response.data
}

export const addToFavorites = async (movieId: number): Promise<void> => {
  const requestBody = new URLSearchParams()
  requestBody.append('id', movieId.toString())

  await apiClient.post('/favorites', requestBody)
}
export const removeFromFavorites = async (movieId: number): Promise<void> => {
  await apiClient.delete(`/favorites/${movieId.toString()}`)
}
