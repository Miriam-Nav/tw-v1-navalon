<script setup>
import { festival } from './data/festival'
import HeroFestival from './components/HeroFestival.vue'
import CartelArtistas from './components/CartelArtistas.vue'
import Programacion from './components/Programacion.vue'
</script>

<template>
  <div class="min-h-screen bg-white text-gray-900">
    <HeroFestival :info="festival.info" />

    <main>
      <CartelArtistas :artistas="festival.artistas" />
      <Programacion :programacion="festival.programacion" />
    </main>
  </div>
</template>
