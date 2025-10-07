<template>
  <div>
    <nav>
      <router-link to="/" :class="{ active: route.path === '/' }"> Главная </router-link>
      <router-link to="/users" :class="{ active: route.path === '/users' }"
        >Пользователи</router-link
      >
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped></style>
