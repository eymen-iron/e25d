<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useTranslation } from 'e25d/vue'
import home from '../locales/home'

const t = useTranslation(home)
const count = ref(0)
</script>

<template>
  <h1>{{ `${t.welcome}` }}</h1>
  <p class="subtitle">{{ `${t.subtitle}` }}</p>

  <div class="card">
    <button @click="count++">
      {{ t.counter({ count }) }}
    </button>
  </div>

  <RouterLink to="/about">About →</RouterLink>
</template>

<style scoped>
.subtitle {
  color: #888;
}
</style>
