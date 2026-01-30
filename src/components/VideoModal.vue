<script setup lang="ts">
import VueLiteYoutubeEmbed from 'vue-lite-youtube-embed'
import 'vue-lite-youtube-embed/style.css'

const props = defineProps<{
  isOpen: boolean
  youtubeId?: string
}>()

const emit = defineEmits(['close'])

const closeModal = () => {
  emit('close')
}
</script>

<template>
  <teleport to="body">
    <div v-if="props.isOpen" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <button class="close-button" @click="closeModal">&times;</button>
        <div v-if="props.youtubeId" class="video-container">
          <VueLiteYoutubeEmbed :id="props.youtubeId" :title="'Трейлер фильма'" />
        </div>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  z-index: 1000;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal-content {
  background: #000;
  width: 90%;
  max-width: 1000px;
  border-radius: 8px;
  position: relative;
  aspect-ratio: 16 / 9;
}

.close-button {
  position: absolute;
  top: 0;
  right: -72px;
  background-color: #ffffff;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  font-size: 2rem;
  color: #000000;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.close-button:hover {
  background-color: #333;
}
.video-container {
  width: 100%;
  height: 100%;
}
</style>
