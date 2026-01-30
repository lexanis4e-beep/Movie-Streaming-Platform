<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Movie } from '@/types/movie'
import { useFavoriteStore } from '@/stores/favorite.store'
import { useAuthStore } from '@/stores/auth.store'
import { useMovieStore } from '@/stores/movie.store'
import { useRouter } from 'vue-router'
import VideoModal from './VideoModal.vue'
import { useMovieUtils } from '@/composables/useMovieUtils'

const props = defineProps<{ movie: Movie }>()

const favoriteStore = useFavoriteStore()
const authStore = useAuthStore()
const movieStore = useMovieStore()
const router = useRouter()

const isFav = computed(() => favoriteStore.isFavorite(props.movie.id))

const movieRef = computed(() => props.movie)

const { ratingColorClass, formattedDuration, formattedRating } = useMovieUtils(movieRef)

const handleFavoriteToggle = () => {
  if (!authStore.isAuth) {
    authStore.openLoginModalFromAnywhere()
    return
  }
  favoriteStore.toggleFavorite(props.movie)
}

const refreshRandomMovie = () => {
  movieStore.loadRandomMovie()
}

const goToMovieDetail = () => {
  router.push({ name: 'movie-detail', params: { id: props.movie.id.toString() } })
}

const isTrailerModalOpen = ref(false)

const openTrailer = () => {
  if (props.movie.trailerYouTubeId) {
    isTrailerModalOpen.value = true
  } else {
    alert('Трейлер недоступен.')
  }
}

const closeTrailerModal = () => {
  isTrailerModalOpen.value = false
}
</script>

<template>
  <div class="hero-banner-container">
    <div class="hero-content-area">
      <div class="movie-meta-info">
        <span :class="['rating-badge', ratingColorClass]">
          <span v-if="formattedRating !== 'N/A'">★</span> {{ formattedRating }}
        </span>
        <span class="meta-data">{{ movie.releaseYear || 'Год' }}</span>
        <span class="meta-data" v-if="movie.genres && movie.genres.length > 0">
          {{ movie.genres[0] }}
        </span>
        <span class="meta-data">{{ formattedDuration }}</span>
      </div>
      <h1 class="movie-title-hero">{{ movie.title || 'Название фильма' }}</h1>
      <p class="movie-plot-hero">{{ movie.plot || 'Описание фильма' }}</p>
      <div class="hero-actions-row">
        <button class="btn-primary" @click="openTrailer">Трейлер</button>
        <button class="btn-secondary" @click="goToMovieDetail">О фильме</button>

        <div class="icon-buttons">
          <button
            @click="handleFavoriteToggle"
            :class="['icon-btn', { 'is-fav': isFav }]"
            title="В избранное"
          >
            <svg
              v-if="isFav"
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
          <button @click="refreshRandomMovie" class="icon-btn" title="Новый фильм">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 2C12.7486 2 15.1749 3.38626 16.6156 5.5H14V7.5H20V1.5H18V3.99936C16.1762 1.57166 13.2724 0 10 0C4.47715 0 0 4.47715 0 10H2C2 5.58172 5.58172 2 10 2ZM18 10C18 14.4183 14.4183 18 10 18C7.25144 18 4.82508 16.6137 3.38443 14.5H6V12.5H0V18.5H2V16.0006C3.82381 18.4283 6.72764 20 10 20C15.5228 20 20 15.5228 20 10H18Z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="hero-image-area">
      <img :src="movie.backdropUrl" :alt="movie.title" class="hero-movie-poster" loading="lazy" />
    </div>
  </div>
  <VideoModal
    :is-open="isTrailerModalOpen"
    :youtube-id="movie.trailerYouTubeId"
    @close="closeTrailerModal"
  />
</template>

<style scoped>
.hero-banner-container {
  display: flex;
  height: 552px;
}

.hero-content-area {
  width: 600px;
  padding: 40px 40px 40px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.hero-image-area {
  width: 680px;
  border-radius: 16px;
  overflow: hidden;
}

.hero-movie-poster {
  border-radius: 16px;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.movie-meta-info {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 0.9rem;
  color: #aaa;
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

.movie-title-hero {
  margin: 0;
  font-weight: 700;
  font-style: Bold;
  font-size: 48px;
  line-height: 56px;
}

.movie-plot-hero {
  margin: 0;
  font-weight: 400;
  font-size: 24px;
  line-height: 32px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hero-actions-row {
  display: flex;
  align-items: center;
  gap: 16px;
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

.btn-secondary {
  background: #393b3c;
  color: white;
  border: 1px solid rgba(0, 0, 0, 0.4);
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

.btn-secondary:hover {
  background-color: rgba(116, 116, 116, 1);
  color: rgba(255, 255, 255, 0.5);
}
.btn-secondary:focus-visible {
  background-color: rgba(116, 116, 116, 1);
  color: rgba(255, 255, 255, 0.5);
}

.icon-buttons {
  display: flex;
  gap: 16px;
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
