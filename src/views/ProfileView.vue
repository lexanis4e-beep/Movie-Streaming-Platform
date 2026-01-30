<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { useFavoriteStore } from '@/stores/favorite.store'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import type { Movie } from '@/types/movie'

const MEDIA_BASE_URL = 'https://cinemaguide.skillbox.cc'
const PLACEHOLDER_URL = 'https://i.ibb.co/PZjWd1rX/item-12249-1716239266-736.jpg'

const authStore = useAuthStore()
const favoriteStore = useFavoriteStore()
const router = useRouter()
const { favorites, isLoading: favLoading, error: favError } = storeToRefs(favoriteStore)

const activeTab = ref<'favorites' | 'settings'>('favorites')

onMounted(() => {
  if (favorites.value.length === 0 && authStore.isAuth) {
    favoriteStore.loadFavorites()
  }
})

const paginatedFavorites = computed<Movie[]>(() => {
  return favorites.value.map((movie) => {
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
})

const userInitials = computed(() => {
  const name = authStore.user?.name || ''
  const surname = authStore.user?.surname || ''
  const firstInitial = name.length > 0 ? name[0] : ''
  const secondInitial = surname.length > 0 ? surname[0] : ''
  return `${firstInitial}${secondInitial}`.toUpperCase()
})

const goToMovieDetail = (id: number) => {
  router.push({ name: 'movie-detail', params: { id: id.toString() } })
}

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<template>
  <div class="profile-view-container">
    <h1 class="main-title-offset">Мой аккаунт</h1>

    <nav class="tabs-nav">
      <button @click="activeTab = 'favorites'" :class="{ active: activeTab === 'favorites' }">
        <span class="tabs-icon"
          ><svg
            width="20"
            height="19"
            viewBox="0 0 20 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.5 0C17.5376 0 20 2.5 20 6C20 13 12.5 17 10 18.5C7.5 17 0 13 0 6C0 2.5 2.5 0 5.5 0C7.35997 0 9 1 10 2C11 1 12.64 0 14.5 0ZM10.9339 15.6038C11.8155 15.0485 12.61 14.4955 13.3549 13.9029C16.3337 11.533 18 8.9435 18 6C18 3.64076 16.463 2 14.5 2C13.4241 2 12.2593 2.56911 11.4142 3.41421L10 4.82843L8.5858 3.41421C7.74068 2.56911 6.5759 2 5.5 2C3.55906 2 2 3.6565 2 6C2 8.9435 3.66627 11.533 6.64514 13.9029C7.39 14.4955 8.1845 15.0485 9.0661 15.6038C9.3646 15.7919 9.6611 15.9729 10 16.1752C10.3389 15.9729 10.6354 15.7919 10.9339 15.6038Z"
              fill="white"
            />
          </svg>
        </span>
        Избранные фильмы
      </button>
      <button @click="activeTab = 'settings'" :class="{ active: activeTab === 'settings' }">
        <span class="tabs-icon"
          ><svg
            width="16"
            height="21"
            viewBox="0 0 16 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 21C0 16.5817 3.58172 13 8 13C12.4183 13 16 16.5817 16 21H14C14 17.6863 11.3137 15 8 15C4.68629 15 2 17.6863 2 21H0ZM8 12C4.685 12 2 9.315 2 6C2 2.685 4.685 0 8 0C11.315 0 14 2.685 14 6C14 9.315 11.315 12 8 12ZM8 10C10.21 10 12 8.21 12 6C12 3.79 10.21 2 8 2C5.79 2 4 3.79 4 6C4 8.21 5.79 10 8 10Z"
              fill="white"
            />
          </svg>
        </span>
        Настройка аккаунта
      </button>
    </nav>

    <div class="tab-content">
      <div v-if="activeTab === 'settings'" class="settings-tab">
        <div class="user-profile-header">
          <div v-if="authStore.user" class="user-details-list">
            <div class="user-row profile-row-with-avatar">
              <div class="avatar-circle">
                {{ userInitials }}
              </div>
              <div class="user-info-text">
                <span class="label">Имя Фамилия</span>
                <span class="value">
                  {{ authStore.user?.name || 'Имя не указано' }} {{ authStore.user?.surname || '' }}
                </span>
              </div>
            </div>

            <div class="user-row profile-row-with-avatar">
              <div class="icon-circle">
                <svg
                  width="22"
                  height="18"
                  viewBox="0 0 22 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21 0C21.5523 0 22 0.44772 22 1V17.0066C22 17.5552 21.5447 18 21.0082 18H2.9918C2.44405 18 2 17.5551 2 17.0066V16H20V4.3L12 11.5L2 2.5V1C2 0.44772 2.44772 0 3 0H21ZM8 12V14H0V12H8ZM5 7V9H0V7H5ZM19.5659 2H4.43414L12 8.8093L19.5659 2Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div class="user-info-text">
                <span class="label">Электронная почта</span>
                <span class="value">{{ authStore.user.email }}</span>
              </div>
            </div>
          </div>
        </div>
        <button @click="handleLogout" class="logout-btn">Выйти из аккаунта</button>
      </div>

      <div v-if="activeTab === 'favorites'" class="favorites-tab">
        <p v-if="favLoading">Загрузка избранного...</p>
        <p v-else-if="favError">Ошибка загрузки: {{ favError }}</p>

        <div v-else-if="favorites.length > 0" class="favorites-list-grid">
          <div
            v-for="movie in paginatedFavorites"
            :key="movie.id"
            class="movie-card"
            @click="goToMovieDetail(movie.id)"
          >
            <img :src="movie.posterUrl" :alt="movie.title" class="movie-poster" />

            <button
              class="delete-btn"
              @click.stop="favoriteStore.removeFavorite(movie.id)"
              title="Удалить из избранного"
            >
              ✕
            </button>
          </div>
        </div>

        <p v-else>У вас пока нет избранных фильмов.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-view-container {
  padding: 64px 0;
  width: 1280px;
  margin: 0 auto;
  color: white;
}
.main-title-offset {
  padding: 0;
  margin: 0 0 64px 0;
  font-weight: 700;
  font-size: 48px;
  line-height: 56px;
}

.tabs-nav {
  margin-bottom: 64px;
  display: flex;
  gap: 64px;
}

.tabs-nav button {
  font-weight: 400;
  font-size: 24px;
  line-height: 32px;
  color: #ffffff;
  background: none;
  border: none;
  padding: 8px 0;
  cursor: pointer;
}

.tabs-nav button.active {
  border-bottom: 1.5px solid rgba(220, 93, 252, 1);
}

.user-details-list {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.profile-row-with-avatar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 0;
  padding: 0;
  border-bottom: none;
}
.user-info-text {
  display: flex;
  flex-direction: column;
}

.user-profile-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
}
.avatar-circle {
  width: 56px;
  height: 56px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: bold;
  flex-shrink: 0;
}
.icon-circle {
  width: 56px;
  height: 56px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-circle svg {
  width: 24px;
  height: 24px;
  fill: currentColor;
}

.label {
  font-weight: 400;
  font-size: 18px;
  line-height: 24px;
  color: #ffffff;
}
.value {
  font-weight: 700;
  font-size: 24px;
  line-height: 32px;
}

.favorites-list-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 64px 40px;
}
.movie-card {
  position: relative;
  cursor: pointer;
  width: 224px;
  height: 336px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0px 0px 80px 0px rgba(255, 255, 255, 0.33);
  cursor: pointer;
}

.movie-poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
}

.delete-btn {
  position: absolute;
  top: -20px;
  right: -20px;
  background-color: rgba(255, 255, 255, 0.8);
  color: rgb(0, 0, 0);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.movie-card:hover .delete-btn {
  opacity: 1;
}

.logout-btn {
  background: #67a5eb;
  color: white;
  border: none;
  padding: 16px 48px;
  border-radius: 28px;
  cursor: pointer;
  font-weight: 700;
  font-size: 18px;
  line-height: 24px;
}

.logout-btn:hover {
  background-color: rgba(69, 82, 110, 1);
  color: rgba(255, 255, 255, 0.5);
}
</style>
