<template>
  <div class="container">
    <p class="title">ToDo</p>
    <hr />

    <input type="text" v-model="inputTodo" @keydown.enter="add()" />
    <button @click="add()" :disabled="!inputTodo.length">Add new todo</button>

    <p>Фильтр</p>
    <!-- <input type="radio" /> -->
    <select v-model="filter">
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.text }}
      </option>
    </select>

    <div class="loading" v-if="loading">Идет загрузка ...</div>
    <div v-else-if="hasNoTodo">Задач нет</div>

    <ul class="list" v-else>
      <li v-for="todo in filteredTodos" :key="todo.id" class="item">
        <label>
          <input type="checkbox" v-model="todo.completed" @click="toggle(todo.id)" />
          <span>{{ todo.title }}</span>
        </label>
        <button @click="remove(todo.id)" class="btn">X</button>
      </li>
    </ul>
    <hr />

    <div>Всего дел: {{ allCountTodo }}</div>
    <div>Осталось дел: {{ remaining }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useTodosStore } from '../stores/todos'
import { storeToRefs } from 'pinia'

const store = useTodosStore()
const { todos, loading, allCountTodo, remaining, options, filteredTodos, filter } =
  storeToRefs(store)

const inputTodo = ref('')

const add = () => {
  store.addTodo(inputTodo.value)
  inputTodo.value = ''
}

const remove = (id: number) => {
  store.deleteTodo(id)
}
const toggle = (id: number) => {
  store.toggleTodo(id)
}

const hasNoTodo = computed(() => todos.value.length === 0)

onMounted(() => {
  if (!store.todos.length) store.getData()
})
</script>

<style scoped></style>
