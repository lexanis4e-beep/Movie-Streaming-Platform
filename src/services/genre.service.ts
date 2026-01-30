import apiClient from './api.service'

export const fetchGenres = async (): Promise<string[]> => {
  try {
    const response = await apiClient.get<string[]>('/movie/genres')
    return response.data
  } catch (error) {
    console.error('Error fetching genres:', error)
    return []
  }
}
