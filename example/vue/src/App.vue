<script setup lang="ts">
import { e25d } from 'e25d'
import { useLanguage } from 'e25d/vue'
import { RouterView } from 'vue-router'

const lang = useLanguage()

const toggleLang = () => {
  e25d.language = lang.value === 'en' ? 'tr' : 'en'
}
</script>

<template>
  <button class="lang-switcher" @click="toggleLang">
    {{ lang === 'en' ? 'TR' : 'EN' }}
  </button>
  <RouterView />
</template>

<style scoped>
.lang-switcher {
  position: fixed;
  top: 16px;
  right: 16px;
}
</style>
