<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="container">
    <p class="title">Счетчик</p>
    <div class="count">
      Значение: <span class="value">{{ count }}</span>
    </div>
    <hr />
    <div class="btns">
      <button @click="increment()" :disabled="count >= max" class="btn increment">Увеличить</button>
      <button @click="decrement()" :disabled="count < min" class="btn decrement">Уменьшить</button>
      <button @click="reset()" class="btn reset">Сброс</button>
      <hr />
      <button @click="toggleAuto()" class="btn auto">Auto</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue'

const count = ref<number>(0)
const min = 1
const max = 10

const isAuto = ref(false)
let intervalId: number| null = null;

const increment = () => {
  if (count.value < max) count.value++
}
const decrement = () => {
  if (count.value > min) count.value--
}
const reset = () => (count.value = min);

const toggleAuto = () => {
  if (isAuto.value) stopAuto()
  else startAuto()
}

const startAuto = () => {
  isAuto.value = true
  intervalId = window.setInterval(() => {
    if (count.value < max) count.value++
    else stopAuto()
  }, 1000)
}

const stopAuto = () => {
  isAuto.value = false
  if (intervalId) clearInterval(intervalId)
}

onUnmounted(stopAuto)

</script>


<style scoped>
.container {
  max-width: 600px;
  padding: 20px;
  border: 2px solid goldenrod;
  border-radius: 10px;
  text-align: center;
  font-family: sans-serif;
  margin: auto;
}
.title {
  font-size: 24px;
  color: rgb(69, 43, 243);
}
.value {
  font-size: 16px;
  color: blueviolet;
}
.btns {
  display: flex;
  align-items: center;
  justify-content: center;
}
.btn {
  padding: 8px 16px;
  margin: 2px;
  font-size: 16px;
  border-radius: 8px;
  border: 1px solid greenyellow;
  cursor: pointer;
  color: aliceblue;
}
.increment {
  background-color: rgb(13, 119, 24);
}
.decrement {
  background-color: rgb(143, 55, 26);
}
.reset {
  background-color: grey;
}
.auto {
  background-color: #b668f3;
}
</style>
