<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchMoviesByGenre } from '@/services/movie.service'
import type { Movie } from '@/types/movie'
import { useGenreStore } from '@/stores/genre.store'

const route = useRoute()
const router = useRouter()
const genreStore = useGenreStore()

const movies = ref<Movie[]>([])
const isLoading = ref(true)
const error = ref<string | null>(null)
const currentPage = ref(1)
const pageSize = 10
const genreName = ref('')
const isListEnded = ref(false)

const handleBack = () => {
  router.back()
}

const loadMovies = async () => {
  const genreId = route.params.id as string
  if (!genreId || isListEnded.value) return
  isLoading.value = true
  try {
    const currentGenre = genreStore.genres.find((g) => g.name === genreId)
    genreName.value = currentGenre ? currentGenre.name : 'Фильмы'

    const response = await fetchMoviesByGenre(genreId, currentPage.value, pageSize)

    const sortedMovies = response.sort((a, b) => b.tmdbRating - a.tmdbRating)
    movies.value = [...movies.value, ...sortedMovies]

    if (response.length < pageSize) {
      isListEnded.value = true
    }
  } catch (err) {
    error.value = 'Не удалось загрузить фильмы этого жанра.'
  } finally {
    isLoading.value = false
  }
}
const handleLoadMore = () => {
  currentPage.value++
  loadMovies()
}

onMounted(async () => {
  await loadMovies()
})

watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      movies.value = []
      currentPage.value = 1
      isListEnded.value = false
      loadMovies()
    }
  },
)

const goToMovieDetail = (id: number) => {
  router.push({ name: 'movie-detail', params: { id: id.toString() } })
}
</script>

<template>
  <div class="genre-detail-view-container">
    <header class="genre-header">
      <div class="header-content-wrapper">
        <button class="back-btn" @click="handleBack" title="Назад">
          <svg
            width="13"
            height="22"
            viewBox="0 0 13 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.714 10.6066L12.9637 18.8561L10.6067 21.2131L0 10.6066L10.6067 0L12.9637 2.35702L4.714 10.6066Z"
              fill="white"
            />
          </svg>
        </button>
        <h1 class="page-title">{{ genreName || 'Жанр' }}</h1>
      </div>
    </header>

    <div v-if="error" class="error-message">{{ error }}</div>

    <div class="movie-grid">
      <div
        v-for="movie in movies"
        :key="movie.id"
        class="movie-card"
        @click="goToMovieDetail(movie.id)"
      >
        <img :src="movie.posterUrl" :alt="movie.title" class="movie-poster" />
        <div class="movie-info-overlay">
          <span class="movie-rating">★ {{ movie.tmdbRating.toFixed(1) }}</span>
        </div>
      </div>
    </div>

    <div class="load-more-area">
      <button v-if="!isListEnded && !isLoading" @click="handleLoadMore" class="btn-show-more">
        Показать ещё
      </button>

      <div v-if="isLoading" class="loader"></div>

      <p v-if="isListEnded && !isLoading && movies.length > 0" class="end-of-list">
        На этом пока всё...
      </p>
    </div>
  </div>
</template>

<style scoped>
.genre-detail-view-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 2rem;
}
.genre-header {
  margin: 0 0 64px;
}

.page-title {
  padding: 0;
  margin: 0;
  font-weight: 700;
  font-size: 48px;
  line-height: 56px;
  text-transform: capitalize;
}
.header-content-wrapper {
  display: flex;
  align-items: center;
  gap: 30px;
}
.back-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.movie-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 30px;
}

.movie-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 2 / 3;
  cursor: pointer;
  background-color: #1a1a1a;
  box-shadow: 0px 0px 80px 0px rgba(255, 255, 255, 0.33);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.movie-card:hover {
  transform: translateY(-5px) scale(1.02);
}

.movie-poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
}

.movie-card:hover .movie-poster {
  opacity: 0.8;
}

.movie-info-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.9) 0%, transparent 100%);
  color: white;
}

.movie-rating {
  display: block;
  color: var(--purple-accent);
  margin-top: 4px;
  font-size: 0.9rem;
  font-weight: bold;
}

.loader {
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top: 4px solid var(--purple-accent);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

.end-of-list {
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 40px;
  font-style: italic;
}

.load-more-area {
  margin-top: 40px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.btn-show-more {
  background: #67a5eb;
  color: white;
  border: none;
  padding: 16px 48px;
  border-radius: 28px;
  cursor: pointer;
  font-weight: 700;
  font-size: 18px;
  line-height: 24px;
  transition:
    background-color 0.3s,
    color 0.3s;
}

.btn-show-more:hover {
  background-color: rgba(69, 82, 110, 1);
  color: rgba(255, 255, 255, 0.5);
}
</style>
