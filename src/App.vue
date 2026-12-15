<script setup>
import { festival } from './data/festival'
import HeroFestival from './components/HeroFestival.vue'
import CartelArtistas from './components/CartelArtistas.vue'
import Programacion from './components/Programacion.vue'
import Entradas from './components/Entradas.vue'
import FooterFestival from './components/FooterFestival.vue'
</script>

<template>
  <div class="min-h-screen bg-white text-gray-900">
    <HeroFestival :info="festival.info" />

    <main>
      <CartelArtistas :artistas="festival.artistas" />
      <Programacion :programacion="festival.programacion" />
      <Entradas :entradas="festival.entradas" />
    </main>

    <FooterFestival :info="festival.info" />
  </div>
</template>
