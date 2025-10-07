import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getUsers } from '../api/service'

export interface IUsers {
  id: number
  name: string
  email: string
}

export const useUsersStore = defineStore('usersStore', () => {
  const users = ref<IUsers[]>([])
  const loading = ref(false)

  const fetchUsers = async () => {
    loading.value = true
    try {
      const result = await getUsers()
      users.value = result
    } catch (error) {
      console.error(error)
    } finally {
      loading.value = false
    }
  }

  return { users, loading, fetchUsers }
})
