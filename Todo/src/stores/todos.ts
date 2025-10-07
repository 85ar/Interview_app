import axios from 'axios'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface ITodo {
  userId: number
  id: number
  title: string
  completed: boolean
}

export type FilterType = 'all' | 'active' | 'completed'

export const useTodosStore = defineStore('toDo', () => {
  const todos = ref<ITodo[]>([])
  const loading = ref<boolean>(false)
  const filter = ref<FilterType>('all')

  const options = ref([
    { text: 'Все', value: 'all' },
    { text: 'Активные', value: 'active' },
    { text: 'Завершенные', value: 'completed' },
  ])

  const getData = async () => {
    try {
      loading.value = true
      const result = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=5')
      todos.value = result.data
    } catch (error) {
      console.error(error)
    } finally {
      loading.value = false
    }
  }

  const addTodo = (todo: string) => {
    if (!todo.trim()) return

    todos.value.push({
      userId: 1,
      id: Date.now(),
      title: todo,
      completed: false,
    })
  }

  const deleteTodo = (id: number) => {
    todos.value = todos.value.filter((item) => item.id !== id)
  }
  const toggleTodo = (id: number) => {
    const todo = todos.value.find((item) => item.id === id)
    if (todo) todo.completed = !todo.completed
  }

  const allCountTodo = computed(() => todos.value.length)

  const remaining = computed(() => todos.value.filter((item) => item.completed === false).length)

  const filteredTodos = computed(() => {
    switch (filter.value) {
      case 'active':
        return todos.value.filter((item) => !item.completed)
      case 'completed':
        return todos.value.filter((item) => item.completed)
      default:
        return todos.value
    }
  })

  return {
    todos,
    loading,
    allCountTodo,
    remaining,
    options,
    filteredTodos,
    filter,
    getData,
    deleteTodo,
    addTodo,
    toggleTodo,
  }
})
