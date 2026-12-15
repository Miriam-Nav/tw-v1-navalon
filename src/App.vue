<script setup>
import { festival } from './data/festival'
import HeroFestival from './components/HeroFestival.vue'
</script>

<template>
  <div class="min-h-screen bg-white text-gray-900">
    <HeroFestival :info="festival.info" />
  </div>
</template>
