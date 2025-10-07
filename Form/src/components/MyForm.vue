<template>
  <div class="container">
    <h2>Форма обратной связи</h2>
    <form action="" class="form" @submit.prevent="submitForm()">
      <div class="label">
        <label for="name">Имя</label>
        <input type="text" v-model="name" placeholder="Введите имя" />
      </div>
      <div class="label">
        <label for="email">Email</label>
        <input type="email" v-model="email" placeholder="Введите email" />
      </div>
      <div class="label">
        <label for="message">Cообщение</label>
        <textarea
          type="textarea"
          v-model="message"
          placeholder="Введите текст сообщения"
          class="textarea"
        ></textarea>
      </div>
      <label class="agree">
        <input type="checkbox" v-model="agree" />
        <span>Согласен с правилами</span>
      </label>

      <div v-if="loading">Отправка данных ...</div>
      <div v-if="success">Форма успешно отправлена</div>
      <div v-if="error">Ошибка отправки формы</div>

      <button type="submit" :disabled="!isValidForm" class="btn">Отправить</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { sendFeedback } from '../api/service'

const name = ref<string>('')
const email = ref<string>('')
const message = ref<string>('')
const agree = ref<boolean>(false)

const loading = ref<boolean>(false)
const success = ref<boolean>(false)
const error = ref<boolean>(false)

const isValidForm = computed(() => {
  const validName = name.value.trim().length > 2
  const validMessage = message.value.trim().length > 10
  return name.value && email.value && message.value && agree.value && validName && validMessage
})

const clear = () => {
  name.value = ''
  email.value = ''
  message.value = ''
  agree.value = false
}

const submitForm = async () => {
  loading.value = true
  try {
    await sendFeedback({
      name: name.value,
      email: email.value,
      message: message.value,
    })
    success.value = true
    clear()
  } catch (err) {
    console.error('Ошибка', err)
    error.value = true
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.container {
  margin: 0 auto;
  padding: 10px;
  font: sans-serif;
}
.form {
  max-width: 280px;
}
.label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px;
}
.textarea {
  height: 60px;
  padding: 4px;
}
.agree {
  display: flex;
  padding-bottom: 10px;
}
.btn {
  cursor: pointer;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background-color: rgb(53, 93, 237);
  color: rgb(249, 249, 249);
  display: flex;
  margin: 0 auto;
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
