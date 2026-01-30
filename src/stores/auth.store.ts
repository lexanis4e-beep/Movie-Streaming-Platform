import { defineStore } from 'pinia'
import { loginUser, registerUser } from '@/services/auth.service'
import apiClient from '@/services/api.service'
import type { LoginPayload, RegisterPayload } from '@/types/auth'
import type { User } from '@/types/auth'
import { useFavoriteStore } from './favorite.store'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    isAuth: false,
    authError: null as string | null,
    isLoading: false,
    showLoginModal: false,
  }),
  actions: {
    async login(credentials: LoginPayload) {
      try {
        await apiClient.post('/auth/login', credentials)
        await this.fetchUser()
      } catch (error) {
        this.authError = 'Неверный логин или пароль'
        this.isAuth = false
      } finally {
        this.isLoading = false
      }
    },

    async register(userData: RegisterPayload) {
      this.authError = null
      this.isLoading = true
      try {
        await registerUser(userData)
        await this.login({ email: userData.email, password: userData.password })
      } catch (error) {
        this.authError = (error as Error).message || 'Ошибка регистрации'
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async fetchUser() {
      try {
        const response = await apiClient.get<User>('/profile')
        this.user = response.data
        this.isAuth = true
        const favoriteStore = useFavoriteStore()
        await favoriteStore.loadFavorites()
      } catch {
        this.user = null
        this.isAuth = false
      }
    },

    async logout() {
      await apiClient.get('/auth/logout')
      this.user = null
      this.isAuth = false
      const favoriteStore = useFavoriteStore()
      favoriteStore.$reset()
    },
    openLoginModalFromAnywhere() {
      this.showLoginModal = true
    },
    closeLoginModalFromAnywhere() {
      this.showLoginModal = false
    },
  },
})
