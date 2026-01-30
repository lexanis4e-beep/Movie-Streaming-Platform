import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import HomeView from '../views/HomeView.vue'
import MovieDetailView from '../views/MovieDetailView.vue'
import GenresView from '../views/GenresView.vue'
import ProfileView from '../views/ProfileView.vue'
import GenreDetailView from '../views/GenreDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/movie/:id',
      name: 'movie-detail',
      component: MovieDetailView,
    },
    {
      path: '/movie/genres',
      name: 'genres',
      component: GenresView,
    },
    {
      path: '/genres/:id',
      name: 'genre-detail',
      component: GenreDetailView,
      meta: { title: 'Жанр' },
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfileView,
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  if (!authStore.isAuth) {
    try {
      await authStore.fetchUser()
    } catch (error) {}
  }
  if (to.meta.requiresAuth && !authStore.isAuth) {
    authStore.openLoginModalFromAnywhere()
    next({ name: 'home' })
  } else {
    next()
  }
})

export default router
