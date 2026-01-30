<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import type { LoginPayload, RegisterPayload } from '@/types/auth'
import marusyaLogo from '@/assets/images/marusya-logo.png'

const props = defineProps<{ isOpen: boolean }>()
const emit = defineEmits(['close'])
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const name = ref('')
const surname = ref('')

const currentMode = ref<'login' | 'register' | 'success'>('login')
const doPasswordsMatch = computed(() => password.value === confirmPassword.value)

const handleAuth = async () => {
  if (currentMode.value === 'register' && !doPasswordsMatch.value) {
    authStore.authError = 'Пароли не совпадают'
    return
  }

  if (currentMode.value === 'login') {
    await authStore.login({ email: email.value, password: password.value } as LoginPayload)
  } else if (currentMode.value === 'register') {
    await authStore.register({
      email: email.value,
      password: password.value,
      name: name.value,
      surname: surname.value,
    } as RegisterPayload)
    currentMode.value = 'success'
  }

  if (authStore.isAuth && currentMode.value === 'login') {
    closeModal()
  }
}

const closeModal = () => {
  emit('close')
  authStore.authError = null
  email.value = password.value = confirmPassword.value = name.value = surname.value = ''
  currentMode.value = 'login'
}

const handleLoginRedirectFromSuccess = () => {
  currentMode.value = 'login'
}

watch(
  () => props.isOpen,
  (val) => {
    document.body.style.overflow = val ? 'hidden' : ''
  },
)

const switchToRegister = () => {
  currentMode.value = 'register'
  authStore.authError = null
}
</script>

<template>
  <teleport to="body">
    <transition name="modal-bounce">
      <div v-if="props.isOpen" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <button class="close-button" @click="closeModal">&times;</button>

          <div v-if="currentMode === 'success'" class="success-container">
            <div class="header-title-wrapper">
              <div class="header-title-login">
                <img :src="marusyaLogo" alt="Логотип Маруся" class="header-logo-image" />
                <span class="header-main-title">маруся</span>
              </div>
              <span class="header-subtitle">Регистрация завершена</span>
            </div>
            <p class="success-message-text">Используйте вашу электронную почту для входа</p>
            <button class="primary-button" @click="handleLoginRedirectFromSuccess">Войти</button>
          </div>

          <div v-else class="form-container-wrapper">
            <h2 class="header-title-wrapper">
              <div class="header-title-login">
                <img :src="marusyaLogo" alt="Логотип Маруся" class="header-logo-image" />
                <span class="header-main-title">маруся</span>
              </div>
              <span v-if="currentMode === 'register'" class="header-subtitle">Регистрация</span>
            </h2>

            <form class="form-log" @submit.prevent="handleAuth">
              <div class="form-group">
                <div class="input-icon-wrapper">
                  <svg
                    class="input-icon"
                    width="22"
                    height="18"
                    viewBox="0 0 22 18"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 0C21.5523 0 22 0.44772 22 1V17.0066C22 17.5552 21.5447 18 21.0082 18H2.9918C2.44405 18 2 17.5551 2 17.0066V16H20V4.3L12 11.5L2 2.5V1C2 0.44772 2.44772 0 3 0H21ZM8 12V14H0V12H8ZM5 7V9H0V7H5ZM19.5659 2H4.43414L12 8.8093L19.5659 2Z"
                    />
                  </svg>
                  <input
                    type="email"
                    id="email"
                    placeholder="Электронная почта"
                    required
                    class="input-with-icon"
                    v-model="email"
                  />
                </div>
              </div>

              <div v-if="currentMode === 'register'">
                <div class="form-group">
                  <div class="input-icon-wrapper">
                    <svg
                      class="input-icon"
                      width="16"
                      height="21"
                      viewBox="0 0 16 21"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 21C0 16.5817 3.58172 13 8 13C12.4183 13 16 16.5817 16 21H14C14 17.6863 11.3137 15 8 15C4.68629 15 2 17.6863 2 21H0ZM8 12C4.685 12 2 9.315 2 6C2 2.685 4.685 0 8 0C11.315 0 14 2.685 14 6C14 9.315 11.315 12 8 12ZM8 10C10.21 10 12 8.21 12 6C12 3.79 10.21 2 8 2C5.79 2 4 3.79 4 6C4 8.21 5.79 10 8 10Z"
                      />
                    </svg>
                    <input
                      type="text"
                      id="name"
                      placeholder="Имя"
                      required
                      class="input-with-icon"
                      v-model="name"
                    />
                  </div>
                </div>
                <div class="form-group">
                  <div class="input-icon-wrapper">
                    <svg
                      class="input-icon"
                      width="16"
                      height="21"
                      viewBox="0 0 16 21"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 21C0 16.5817 3.58172 13 8 13C12.4183 13 16 16.5817 16 21H14C14 17.6863 11.3137 15 8 15C4.68629 15 2 17.6863 2 21H0ZM8 12C4.685 12 2 9.315 2 6C2 2.685 4.685 0 8 0C11.315 0 14 2.685 14 6C14 9.315 11.315 12 8 12ZM8 10C10.21 10 12 8.21 12 6C12 3.79 10.21 2 8 2C5.79 2 4 3.79 4 6C4 8.21 5.79 10 8 10Z"
                      />
                    </svg>
                    <input
                      type="text"
                      id="surname"
                      placeholder="Фамилия"
                      required
                      class="input-with-icon"
                      v-model="surname"
                    />
                  </div>
                </div>
              </div>

              <div class="form-group">
                <div class="input-icon-wrapper">
                  <svg
                    class="input-icon"
                    width="22"
                    height="12"
                    viewBox="0 0 22 12"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.917 7C11.441 9.8377 8.973 12 6 12C2.68629 12 0 9.3137 0 6C0 2.68629 2.68629 0 6 0C8.973 0 11.441 2.16229 11.917 5H22V7H20V11H18V7H16V11H14V7H11.917ZM6 10C8.20914 10 10 8.2091 10 6C10 3.79086 8.20914 2 6 2C3.79086 2 2 3.79086 2 6C2 8.2091 3.79086 10 6 10Z"
                    />
                  </svg>
                  <input
                    type="password"
                    id="password"
                    placeholder="Пароль"
                    v-model="password"
                    required
                    class="input-with-icon"
                  />
                </div>
              </div>

              <div v-if="currentMode === 'register'" class="form-group">
                <div class="input-icon-wrapper">
                  <svg
                    class="input-icon"
                    width="22"
                    height="12"
                    viewBox="0 0 22 12"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.917 7C11.441 9.8377 8.973 12 6 12C2.68629 12 0 9.3137 0 6C0 2.68629 2.68629 0 6 0C8.973 0 11.441 2.16229 11.917 5H22V7H20V11H18V7H16V11H14V7H11.917ZM6 10C8.20914 10 10 8.2091 10 6C10 3.79086 8.20914 2 6 2C3.79086 2 2 3.79086 2 6C2 8.2091 3.79086 10 6 10Z"
                    />
                  </svg>
                  <input
                    type="password"
                    id="confirmPassword"
                    placeholder="Подтвердить пароль"
                    v-model="confirmPassword"
                    required
                    class="input-with-icon"
                    :class="{
                      'input-error-border': !doPasswordsMatch && confirmPassword.length > 0,
                    }"
                  />
                </div>
              </div>
              <p v-if="authStore.authError" class="error-message">{{ authStore.authError }}</p>
              <button type="submit" :disabled="authStore.isLoading" class="primary-button">
                {{ currentMode === 'login' ? 'Войти' : 'Создать аккаунт' }}
              </button>
            </form>

            <button
              v-if="currentMode === 'login'"
              @click="switchToRegister"
              class="secondary-button"
            >
              Регистрация
            </button>
            <button v-else @click="currentMode = 'login'" class="secondary-button">
              У меня есть аккаунт
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #ffffff;
  border-radius: 24px;
  padding: 64px 40px;
  width: 420px;
  position: relative;
  color: rgb(0, 0, 0);
}

.close-button {
  position: absolute;
  top: 0;
  right: -72px;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  font-size: 36px;
  color: #000;
  width: 48px;
  height: 48px;
}

.header-title-wrapper {
  display: flex;
  align-items: center;
  gap: 24px;
  margin: 0;
  justify-content: center;
  flex-direction: column;
}

.header-logo-image {
  height: 32px;
  width: auto;
}

.header-main-title {
  font-size: 26px;
  font-family: sans-serif;
  font-weight: 400;
  color: #000000;
  line-height: 1;
}
.header-title-login {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.header-subtitle {
  font-weight: 700;
  font-size: 24px;
  line-height: 32px;
  font-family: sans-serif;
}
input:focus {
  outline: none;
}

.input-icon-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  outline: none;
}

.input-with-icon {
  padding-left: 45px !important;
  width: 100%;
}

.input-icon {
  color: rgba(0, 0, 0, 0.4);
  position: absolute;
  left: 15px;
  pointer-events: none;
}

.input-icon-wrapper:hover .input-icon path {
  fill: rgba(180, 169, 255, 1);
}
.input-icon-wrapper:focus-visible .input-icon path {
  fill: rgba(180, 169, 255, 1);
}

.form-log {
  margin: 24px 0;
}

.form-group {
  color: rgba(0, 0, 0, 0.4);
  display: flex;
  margin: 0 0 12px 0;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
}

.form-group input {
  width: 100%;
  padding: 16px;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.4);
  color: rgb(0, 0, 0);
  border-radius: 8px;
}

.form-group input:hover {
  border: 1px solid rgba(180, 169, 255, 1);
}

.form-group input:focus-visible {
  border: 1px solid rgba(180, 169, 255, 1);
}

.primary-button {
  width: 100%;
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
.primary-button:hover {
  background-color: rgba(69, 82, 110, 1);
  color: rgba(255, 255, 255, 0.5);
}
.primary-button:focus-visible {
  background-color: rgba(69, 82, 110, 1);
  color: rgba(255, 255, 255, 0.5);
}

.secondary-button {
  background-color: transparent;
  color: #000000;
  font-weight: 700;
  font-size: 18px;
  line-height: 24px;
  border: none;
  width: 100%;
  cursor: pointer;
}

.success-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.success-message-text {
  margin: 0 60px;
  font-weight: 400;
  font-size: 18px;
  line-height: 24px;
  text-align: center;
}
</style>
