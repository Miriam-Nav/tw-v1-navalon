<script setup>
// Recibe la información del festival por props
defineProps({
  info: {
    type: Object,
    required: true,
  },
})

// Calcula el año actual con JavaScript
const anioActual = new Date().getFullYear()
</script>

<template>
  <!-- Pie de página del festival -->
  <footer class="bg-purple-950 border-t border-rose-900/50 text-rose-100/80 py-10 px-4">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <!-- Nombre y año -->
      <div class="text-center md:text-left">
        <p class="font-extrabold tracking-wider text-white">{{ info.nombre }}</p>
        <p class="text-xs text-rose-200/70 mt-1">
          © {{ anioActual }} {{ info.nombre }} · {{ info.ubicacion }}
        </p>
      </div>

      <!-- Enlaces rápidos -->
      <nav class="flex gap-6 text-sm font-medium" aria-label="Enlaces del pie de página">
        <a href="#cartel" class="hover:text-white transition duration-200">Cartel</a>
        <a href="#programacion" class="hover:text-white transition duration-200">Programación</a>
        <a href="#entradas" class="hover:text-white transition duration-200">Entradas</a>
      </nav>

      <!-- Redes sociales -->
      <div class="flex gap-5 text-sm font-medium">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram de SOLARIS FEST"
          class="hover:text-white transition duration-200"
        >
          Instagram
        </a>
        <a
          href="https://x.com"
          target="_blank"
          rel="noreferrer"
          aria-label="X de SOLARIS FEST"
          class="hover:text-white transition duration-200"
        >
          X
        </a>
        <a
          href="https://tiktok.com"
          target="_blank"
          rel="noreferrer"
          aria-label="TikTok de SOLARIS FEST"
          class="hover:text-white transition duration-200"
        >
          TikTok
        </a>
        <a
          href="https://spotify.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Spotify de SOLARIS FEST"
          class="hover:text-white transition duration-200"
        >
          Spotify
        </a>
      </div>
    </div>
  </footer>
</template>
