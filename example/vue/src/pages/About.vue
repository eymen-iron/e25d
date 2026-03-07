<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useTranslation } from 'e25d/vue'
import about from '../locales/about'

const t = useTranslation(about)
</script>

<template>
  <h1>{{ `${t.title}` }}</h1>
  <p class="subtitle">{{ `${t.description}` }}</p>
  <p class="team">{{ t.team({ count: 4 }) }}</p>

  <RouterLink to="/">← {{ `${t.back}` }}</RouterLink>
</template>

<style scoped>
.subtitle {
  color: #888;
}
.team {
  font-size: 1.25rem;
  margin-top: 1.5rem;
}
</style>
