<script setup lang="ts">
import { onMounted } from 'vue'
import { useGenreStore } from '@/stores/genre.store'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import type { Genre } from '@/types/movie'

const genreStore = useGenreStore()
const { genres, isLoading } = storeToRefs(genreStore)
const router = useRouter()

onMounted(() => {
  if (genres.value.length === 0) {
    genreStore.loadGenres()
  }
})

const selectGenreAndRedirect = (genre: Genre) => {
  router.push({ name: 'genre-detail', params: { id: genre.name.toLowerCase() } })
}
</script>

<template>
  <div class="genres-view">
    <h1 class="page-title">Жанры фильмов</h1>
    <p v-if="isLoading">Загрузка жанров...</p>
    <div v-else class="genres-grid">
      <div
        v-for="genre in genres"
        :key="genre.id"
        class="genre-card"
        @click="selectGenreAndRedirect(genre)"
      >
        <div class="genre-image-placeholder"></div>
        <span class="genre-name-overlay">{{ genre.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.genres-view {
  padding: 4rem 2rem;
  max-width: 1280px;
  margin: 0 auto;
}

.page-title {
  padding: 0;
  margin: 0 0 64px 0;
  font-weight: 700;
  font-size: 48px;
  line-height: 56px;
}

.genres-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
}

.genre-card {
  min-width: 290px;
  min-height: 304px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0px 0px 80px 0px rgba(255, 255, 255, 0.33);
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.4s ease,
    box-shadow 0.4s ease;
  position: relative;
  background-image: url('https://i.ibb.co/PZjWd1rX/item-12249-1716239266-736.jpg');
  background-size: 70%;
  background-repeat: no-repeat;
  background-color: #fff;
  background-position: center top;
}

.genre-card:hover {
  transform: translateY(-8px) scale(1.01);
}

.genre-image-placeholder {
  width: 100%;
  height: 84px;
  background-color: rgb(0, 0, 0);
  position: absolute;
  bottom: 0;
  left: 0;
}

.genre-name-overlay {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  padding: 0;
  margin: 0;
  color: white;
  font-weight: bold;
  text-transform: capitalize;
  font-size: 1.3rem;
}
</style>
