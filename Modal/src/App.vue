<script setup lang="ts">
import { ref } from 'vue'
import Modal from './components/Modal.vue'

const show = ref<boolean>(false)

const showModal = () => {
  show.value = true
}

const closeModal = () => {
  show.value = false
}
</script>

<template>
  <h1>Modal</h1>
  <button @click="showModal()">Показать модалку</button>

  <Modal :show="show" @close="closeModal">
    <div>
      <p>Содержимое</p>
    </div>
  </Modal>
</template>

<style scoped></style>
