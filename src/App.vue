<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import { onMounted, ref } from 'vue'
import { useAuthStore } from './stores/auth.store'

const authStore = useAuthStore()
const isAuthCheckComplete = ref(false)
onMounted(async () => {
  if (!authStore.isAuth) {
    await authStore.fetchUser()
  }
  isAuthCheckComplete.value = true
})
</script>

<template>
  <div class="app-container">
    <AppHeader />
    <main class="app-content">
      <router-view />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
}

.app-container {
  min-height: 100vh;
  background:
    linear-gradient(180deg, #000000 0%, rgba(39, 36, 36, 0.7) 100%),
    linear-gradient(178.73deg, rgba(39, 135, 245, 0.18) -17.53%, rgba(163, 147, 245, 0.18) 131.74%);
  background-blend-mode: screen;
  background-color: #000;
  background-attachment: fixed;
  color: #fff;
  font-family: sans-serif;
  margin: 0;
  padding: 0;
}
</style>
