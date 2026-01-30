<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useMovieStore } from '@/stores/movie.store'
import { useGenreStore } from '@/stores/genre.store'
import { storeToRefs } from 'pinia'
import type { Movie } from '@/types/movie'
import { useRouter } from 'vue-router'
import HeroMovieBanner from '@/components/HeroMovieBanner.vue'

const movieStore = useMovieStore()
const genreStore = useGenreStore()
const { movies, isLoading, error, randomHeroMovie } = storeToRefs(movieStore)

const filteredMovies = computed<Movie[]>(() => {
  const filtered = movies.value.filter((movie) => {
    const matchesGenre =
      genreStore.selectedGenreId === null ||
      movie.genres.some((genreName) => genreName === genreStore.selectedGenreId)
    return matchesGenre
  })
  return filtered.slice(0, 10)
})

onMounted(() => {
  movieStore.loadMovies()
  movieStore.loadRandomMovie()
})

const router = useRouter()

const goToMovieDetail = (id: number) => {
  if (id === null || id === undefined) {
    return
  }
  router.push({ name: 'movie-detail', params: { id: id.toString() } })
}
</script>

<template>
  <div class="home-view">
    <p v-if="isLoading">Загрузка контента...</p>
    <p v-if="error">{{ error }}</p>

    <HeroMovieBanner v-if="randomHeroMovie" :movie="randomHeroMovie" />

    <div class="content-section">
      <h2 class="movie-list-title">Топ 10 фильмов</h2>
      <div class="movie-list">
        <div
          v-for="movie in filteredMovies"
          :key="movie.id"
          class="movie-card"
          @click="goToMovieDetail(movie.id)"
        >
          <div class="poster-container">
            <img :src="movie.posterUrl" :alt="movie.title" class="movie-poster" loading="lazy" />
          </div>
        </div>
      </div>
      <p v-if="filteredMovies.length === 0 && !isLoading">Ничего не найдено.</p>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  padding: 1rem;
  max-width: 1280px;
  margin: 0 auto;
}
.movie-list-title {
  font-weight: 700;
  font-size: 40px;
  line-height: 48px;
}

.movie-list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 64px 40px;
}

.movie-card {
  width: 224px;
  height: 336px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  overflow: hidden;
  box-shadow: 0px 0px 80px 0px rgba(255, 255, 255, 0.33);
  cursor: pointer;
}

.poster-container {
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease;
  width: 100%;
  height: 100%;
}

.movie-poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.movie-card:hover .poster-container {
  transform: scale(1.05);
}
</style>
