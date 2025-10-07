<template>
  <div class="page">
    <h2>Список пользователей</h2>
    <hr />
    <div v-if="loading">Загрузка списка пользователей ...</div>
    <ul class="list" v-else>
      <li v-for="user in users" :key="user.id" class="item">
        <span>{{ user.name }}</span> - <span>{{ user.email }}</span>
      </li>
    </ul>

    <router-link to="/" >На главную</router-link>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUsersStore } from '../stores/store'
import { storeToRefs } from 'pinia'

const usersStore = useUsersStore()
const { users, loading } = storeToRefs(usersStore)

onMounted(() => {
  if (!users.value.length) usersStore.fetchUsers()
})
</script>

<style scoped></style>
