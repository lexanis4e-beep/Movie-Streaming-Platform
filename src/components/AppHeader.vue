<script setup lang="ts">
import { ref, computed } from 'vue' // Добавьте watch сюда
import { useAuthStore } from '@/stores/auth.store'
import { useSearchStore } from '@/stores/search.store'
import marusyaLogo from '@/assets/images/marusya-logo.png'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import LoginModal from './LoginModal.vue'

const authStore = useAuthStore()
const searchStore = useSearchStore()
const { isAuth, user } = storeToRefs(authStore)
const router = useRouter()

const showDropdownResults = ref(false)

const searchQuery = computed({
  get: () => searchStore.searchQuery,
  set: (value) => {
    searchStore.setQuery(value)
  },
})

const openLoginModal = () => {
  authStore.openLoginModalFromAnywhere()
}
const closeLoginModal = () => {
  authStore.closeLoginModalFromAnywhere()
}

const goToProfile = () => {
  router.push('/profile')
}

const handleFocus = () => {
  showDropdownResults.value = true
}
const handleBlur = () => {
  setTimeout(() => (showDropdownResults.value = false), 200)
}

const getRatingColorClass = (rating: number | undefined | null): string => {
  if (typeof rating !== 'number' || isNaN(rating) || rating === 0) {
    return 'rating-unavailable'
  }
  if (rating >= 8.6) return 'rating-yellow'
  if (rating >= 6.3) return 'rating-green'
  if (rating >= 4.3) return 'rating-gray'
  return 'rating-red'
}

const formatRating = (rating: number | undefined | null): string => {
  if (typeof rating === 'number' && !isNaN(rating) && rating > 0) {
    return rating.toFixed(1).replace('.', ',')
  }
  return 'N/A'
}
const handleResultClick = (id: number) => {
  router.push({ name: 'movie-detail', params: { id: id.toString() } })
  showDropdownResults.value = false
  searchStore.setQuery('')
}
</script>

<template>
  <header class="app-header">
    <div class="header-container">
      <div class="logo" @click="router.push('/')">
        <img :src="marusyaLogo" alt="Логотип VK Маруся" class="logo-image" />
        <span class="logo-vk">маруся</span>
      </div>
      <nav class="main-nav">
        <router-link to="/">Главная</router-link>
        <router-link to="/movie/genres" class="genres-link"> Жанры </router-link>
        <div class="search-integrated-wrapper">
          <span class="search-icon">
            <svg
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"
                fill="white"
                fill-opacity="0.5"
              />
            </svg>
          </span>
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Поиск"
            class="search-input-integrated"
            @focus="handleFocus"
            @blur="handleBlur"
          />
          <button v-if="searchQuery" @click="searchQuery = ''" class="clear-search-btn">
            <svg
              width="13"
              height="13"
              viewBox="0 0 13 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.36396 4.94978L11.3138 0L12.728 1.41421L7.77816 6.36398L12.728 11.3137L11.3138 12.7279L6.36396 7.77818L1.41422 12.7279L0 11.3137L4.94976 6.36398L0 1.41421L1.41422 0L6.36396 4.94978Z"
                fill="white"
                fill-opacity="0.5"
              />
            </svg>
          </button>

          <div v-if="showDropdownResults && searchQuery.length > 2" class="search-results-dropdown">
            <div v-if="searchStore.isLoading" class="dropdown-status">Загрузка...</div>
            <div v-else-if="searchStore.searchResults.length > 0">
              <div
                v-for="movie in searchStore.formattedResults"
                :key="movie.id"
                class="dropdown-item"
                @click="handleResultClick(movie.id)"
              >
                <img :src="movie.posterUrl" class="result-poster" alt="Постер фильма" />
                <div class="result-info">
                  <div class="result-meta">
                    <span
                      v-if="formatRating(movie.tmdbRating) !== 'N/A'"
                      :class="['result-rating-badge', getRatingColorClass(movie.tmdbRating)]"
                    >
                      <span class="star">★</span> {{ formatRating(movie.tmdbRating) }}
                    </span>
                    <span v-else :class="['result-rating-badge', 'rating-unavailable']"> N/A </span>
                    <!-- Год релиза -->
                    <span class="result-year">{{ movie.releaseYear }}</span>
                    <!-- Жанры -->
                    <span class="result-genres">{{ movie.genres.join(', ') }}</span>
                    <!-- Длительность (конвертируем минуты в читаемый формат) -->
                    <span v-if="movie.runtime" class="result-runtime">
                      {{ Math.floor(movie.runtime / 60) }}ч {{ movie.runtime % 60 }}мин
                    </span>
                  </div>
                  <div class="result-title">{{ movie.title }}</div>
                </div>
              </div>
            </div>
            <div v-else class="dropdown-status">Ничего не найдено</div>
          </div>
        </div>
      </nav>

      <div class="auth-section">
        <button v-if="!isAuth" @click="openLoginModal" class="auth-button">Войти</button>
        <div v-else class="user-profile-widget">
          <span class="user-name-display" @click="goToProfile">{{
            user?.name || user?.username || user?.email
          }}</span>
        </div>
      </div>
    </div>
  </header>
  <LoginModal :isOpen="authStore.showLoginModal" @close="closeLoginModal" />
</template>

<style scoped>
.app-header {
  backdrop-filter: blur(20px);
  padding: 24px;
  position: sticky;
  top: 0;
  z-index: 2000;
}

.header-container {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;

  gap: 80px;
  padding: 0;
  height: 48px;
}

.logo {
  cursor: pointer;
  flex-shrink: 0;
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.logo-image {
  height: 32px;
  width: auto;
  display: block;
}

.logo-vk {
  line-height: 1;
  font-size: 26px;
  font-weight: 400;
  color: #fff;
}
.main-nav {
  display: flex;
  gap: 40px;
}

.main-nav a,
.genres-button,
.user-name-display,
.auth-button {
  font-size: 24px;
  font-weight: 400;
  line-height: 32px;
  color: #fff;
  text-decoration: none;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  position: relative;
  transition: opacity 0.2s ease;
}

.main-nav a:hover::after,
.genres-button:hover::after,
.user-name-display:hover::after,
.main-nav a.router-link-active::after {
  content: '';
  color: #ffffff;
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 1.5px;
  background-color: #dc5dfc;
}

.router-link-active::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 1.5px;
  background-color: #dc5dfc;
}

.user-profile-widget {
  display: flex;
  align-items: center;
}

.search-wrapper {
  position: relative;
  flex-grow: 1;
  margin: 0 20px;
}

.search-input-integrated {
  min-width: 552px;

  padding: 12px 52px;
  background-color: rgba(57, 59, 60, 1);
  border: none;
  border-radius: 4px;
  color: white;
  outline: none;
}

.search-integrated-wrapper {
  width: 100%;
  position: relative;
}
.search-icon {
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.clear-search-btn {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
}

.search-results-dropdown {
  position: absolute;
  top: calc(100% + 16px);
  left: 0;
  right: 0;
  background-color: rgba(57, 59, 60, 1);
  border: none;
  border-radius: 8px;
  z-index: 100;
  max-height: 500px;
  padding: 8px;
}
.dropdown-item {
  padding: 10px 16px;
  cursor: pointer;
  color: white;
  display: flex;
  align-items: center;
  gap: 15px;
}
.dropdown-item:hover {
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 6px;
  background-color: unset;
  padding: 8px;
  margin: 0 7px;
}
.result-poster {
  width: 48px;
  height: 72px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
  margin-right: 10px;
  border-radius: 4px;
}
.result-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.result-meta {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
}
.result-title {
  font-weight: 700;
  font-size: 18px;
  line-height: 24px;
}

.dropdown-status {
  padding: 10px 15px;
  color: #aaa;
}

.result-rating-badge {
  font-size: 12px;
  line-height: 16px;
  padding: 2px 8px;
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

.star {
  font-size: 12px;
}
</style>
