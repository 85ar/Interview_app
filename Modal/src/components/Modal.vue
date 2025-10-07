<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <Teleport to="body">
    <transition name="fade">
      <div class="modal" v-if="props.show" @click.self="close()">
        <div class="modal-content">
          <div class="modal-header">
            <p class="title">Modal</p>
            <button @click="close()" class="btn-close">Close</button>
          </div>
          <div class="modal-body">
            <slot></slot>
          </div>
        </div>
      </div> </transition
  ></Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  show: boolean
}>()

const emit = defineEmits(['close'])

const close = () => {
  emit('close')
}
</script>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  padding: 20px;
  min-width: 300px;
  max-width: 90%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  position: relative;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-weight: bold;
  font-size: 18px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
