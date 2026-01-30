export interface Movie {
  id: number
  title: string
  plot: string
  posterUrl: string
  backdropUrl: string

  tmdbRating: number
  releaseYear: number
  runtime: number
  genres: string[]

  trailerYouTubeId: string

  language: string
  budget: string
  revenue: string
  director: string
  production: string
  awardsSummary: string
}

export interface Genre {
  id: number
  name: string
}

export interface AuthResponse {
  message: string
}
