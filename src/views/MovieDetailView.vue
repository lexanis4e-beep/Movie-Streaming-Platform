<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { fetchMovieById } from '@/services/movie.service'
import type { Movie } from '@/types/movie'
import { useFavoriteStore } from '@/stores/favorite.store'
import { useAuthStore } from '@/stores/auth.store'
import VideoModal from '@/components/VideoModal.vue'
import { useMovieUtils } from '@/composables/useMovieUtils'

const PLACEHOLDER_URL = 'https://i.ibb.co/PZjWd1rX/item-12249-1716239266-736.jpg'

const route = useRoute()

const favoriteStore = useFavoriteStore()
const authStore = useAuthStore()

const movie = ref<Movie | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isTrailerModalOpen = ref(false)

const { ratingColorClass, formattedDuration, formatCurrency, formattedRating } =
  useMovieUtils(movie)

const finalImageUrl = computed(() => {
  if (movie.value?.backdropUrl) {
    return movie.value.backdropUrl
  }
  return PLACEHOLDER_URL
})

onMounted(async () => {
  const movieId = route.params.id as string
  if (!movieId) {
    error.value = 'ID фильма не указан.'
    isLoading.value = false
    return
  }

  isLoading.value = true
  movie.value = await fetchMovieById(movieId)
  if (!movie.value) {
    error.value = 'Фильм не найден.'
  }
  isLoading.value = false
})

const isFavorite = computed(() => (movie.value ? favoriteStore.isFavorite(movie.value.id) : false))

const handleFavoriteToggle = () => {
  if (!authStore.isAuth) {
    authStore.openLoginModalFromAnywhere()
    return
  }
  if (movie.value) {
    favoriteStore.toggleFavorite(movie.value)
  }
}

const openTrailerModal = () => {
  if (movie.value?.trailerYouTubeId) {
    isTrailerModalOpen.value = true
  } else {
    alert('Трейлер недоступен.')
  }
}
</script>

<template>
  <div class="movie-detail-view">
    <p v-if="isLoading">Загрузка деталей фильма...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <div v-if="movie && !isLoading" class="movie-container">
      <div class="movie-header">
        <div class="movie-info">
          <div class="movie-meta-header">
            <span :class="['rating-badge', ratingColorClass]">
              <span v-if="formattedRating !== 'N/A'">★</span> {{ formattedRating }}
            </span>
            <span class="meta-data">{{ movie.releaseYear }}</span>
            <span class="meta-data">{{ movie.genres.join(', ') }}</span>
            <span class="meta-data">{{ formattedDuration }}</span>
          </div>

          <h1 class="movie-title">{{ movie.title }}</h1>
          <p class="movie-plot">{{ movie.plot }}</p>

          <div class="movie-actions">
            <button class="btn-primary" @click="openTrailerModal">Трейлер</button>

            <button
              @click="handleFavoriteToggle"
              :class="['icon-btn', { 'is-fav': isFavorite }]"
              title="В избранное"
            >
              <svg
                v-if="isFavorite"
                width="20"
                height="19"
                viewBox="0 0 20 19"
                fill="#B4A9FF"
                xmlns="http://www.w3.org/2000/svg"
                class="icon-filled"
              >
                <path
                  d="M14.5 0C17.5376 0 20 2.5 20 6C20 13 12.5 17 10 18.5C7.5 17 0 13 0 6C0 2.5 2.5 0 5.5 0C7.35997 0 9 1 10 2C11 1 12.64 0 14.5 0Z"
                />
              </svg>

              <svg
                v-else
                width="20"
                height="19"
                viewBox="0 0 20 19"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                class="icon-outline"
              >
                <path
                  d="M14.5 0C17.5376 0 20 2.5 20 6C20 13 12.5 17 10 18.5C7.5 17 0 13 0 6C0 2.5 2.5 0 5.5 0C7.35997 0 9 1 10 2C11 1 12.64 0 14.5 0ZM10.9339 15.6038C11.8155 15.0485 12.61 14.4955 13.3549 13.9029C16.3337 11.533 18 8.9435 18 6C18 3.64076 16.463 2 14.5 2C13.4241 2 12.2593 2.56911 11.4142 3.41421L10 4.82843L8.5858 3.41421C7.74068 2.56911 6.5759 2 5.5 2C3.55906 2 2 3.6565 2 6C2 8.9435 3.66627 11.533 6.64514 13.9029C7.39 14.4955 8.1845 15.0485 9.0661 15.6038C9.3646 15.7919 9.6611 15.9729 10 16.1752C10.3389 15.9729 10.6354 15.7919 10.9339 15.6038Z"
                />
              </svg>
            </button>
          </div>
        </div>
        <div class="movie-image-area">
          <img
            :src="finalImageUrl"
            :alt="movie.title"
            class="movie-backdrop-image"
            loading="lazy"
          />
        </div>
      </div>

      <div class="about-movie-section">
        <h2 class="about-movie-title">О фильме</h2>
        <table class="movie-details-table">
          <tr v-if="movie.language">
            <td>Язык оригинала</td>
            <td>{{ movie.language }}</td>
          </tr>

          <tr v-if="movie.budget">
            <td>Бюджет</td>
            <td>{{ formatCurrency(movie.budget) }}</td>
          </tr>
          <tr v-if="movie.revenue">
            <td>Выручка</td>
            <td>{{ formatCurrency(movie.revenue) }}</td>
          </tr>
          <tr v-if="movie.director">
            <td>Режиссёр</td>
            <td>{{ movie.director }}</td>
          </tr>
          <tr v-if="movie.production">
            <td>Продакшен</td>
            <td>{{ movie.production }}</td>
          </tr>
          <tr v-if="movie.awardsSummary">
            <td>Награды</td>
            <td>{{ movie.awardsSummary }}</td>
          </tr>
        </table>
      </div>
    </div>
    <VideoModal
      :is-open="isTrailerModalOpen"
      :youtube-id="movie?.trailerYouTubeId"
      @close="isTrailerModalOpen = false"
    />
  </div>
</template>

<style scoped>
.movie-detail-view {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0;
}
.movie-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.movie-header {
  display: flex;
  height: 552px;
}

.movie-info {
  width: 600px;
  padding: 40px 40px 40px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.movie-meta-header {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 0.9rem;
  color: #aaa;
}

.movie-actions {
  display: flex;
  gap: 16px;
  align-items: center;
}

.movie-image-area {
  width: 680px;
  border-radius: 16px;
  overflow: hidden;
}

.movie-backdrop-image {
  border-radius: 16px;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.about-movie-title {
  font-weight: 700;
  font-size: 40px;
  line-height: 48px;
  margin: 0 0 64px 0;
  padding: 0;
}

.movie-details-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0;
}
.movie-details-table td {
  font-weight: 400;
  font-size: 18px;
  line-height: 24px;
  padding: 0 0 24px 0;
}
.movie-details-table td:first-child {
  width: 320px;
  margin: 0 8px 0 0;
  padding: 0 8px 24px 0;
  position: relative;
}

.movie-details-table td:first-child::after {
  content: '.....................................';
  position: absolute;
  font-weight: 400;
  font-size: 18px;
  line-height: 24px;
  left: auto;
  right: 15px;
  top: 30%;
  transform: translateY(-50%);
  overflow: hidden;
  white-space: nowrap;
  letter-spacing: 2px;
  color: #4a4a4a;
  opacity: 0.5;
}
.rating-badge {
  font-size: 18px;
  line-height: 24px;
  padding: 4px 12px;
  border-radius: 16px;
  font-weight: 700;
  color: rgb(255, 255, 255);
}
.rating-yellow {
  background: #a59400;
}
.rating-green {
  background: #308e21;
}
.rating-gray {
  background: #777777;
}
.rating-red {
  background: #c82020;
}
.rating-unavailable {
  background: unset;
}

.meta-data {
  color: #ffffffb2;
  font-weight: 400;
  font-size: 18px;
  line-height: 24px;
}

.movie-title {
  margin: 0;
  font-weight: 700;
  font-style: Bold;
  font-size: 48px;
  line-height: 56px;
}

.movie-plot {
  margin: 0;
  font-weight: 400;
  font-size: 24px;
  line-height: 32px;
  display: -webkit-box;
  -webkit-line-clamp: 8;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-primary {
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
.btn-primary:hover {
  background-color: rgba(69, 82, 110, 1);
  color: rgba(255, 255, 255, 0.5);
}
.btn-primary:focus-visible {
  background-color: rgba(69, 82, 110, 1);
  color: rgba(255, 255, 255, 0.5);
}

.icon-btn {
  background: #333;
  color: white;
  border-radius: 28px;
  padding: 19px 24px;
  border: 1px solid rgba(0, 0, 0, 0.4);
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background-color 0.3s,
    color 0.3s;
}

.icon-btn:hover {
  background-color: rgba(116, 116, 116, 1);
  color: rgba(255, 255, 255, 0.5);
}
.icon-btn:focus-visible {
  background-color: rgba(116, 116, 116, 1);
  color: rgba(255, 255, 255, 0.5);
}
</style>
