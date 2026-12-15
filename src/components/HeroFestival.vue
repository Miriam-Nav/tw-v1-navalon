<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

// Recibe la información general del festival por props
const props = defineProps({
  info: {
    type: Object,
    required: true,
  },
})

// Imagen de concierto de fondo para combinar con el degradado
const imagenFondo =
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1600&q=80'

// Guarda los valores de la cuenta atrás en tiempo real
const cuentaAtras = ref({
  dias: 0,
  horas: 0,
  minutos: 0,
  segundos: 0,
})

let temporizador = null

// Calcula el tiempo restante hasta el inicio del festival
function actualizarCuentaAtras() {
  const ahora = Date.now()
  const objetivo = new Date(props.info.fechaObjetivo).getTime()
  const diferencia = Math.max(0, objetivo - ahora)

  cuentaAtras.value = {
    dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diferencia / (1000 * 60)) % 60),
    segundos: Math.floor((diferencia / 1000) % 60),
  }
}

// Inicia el intervalo al montar y lo limpia al desmontar
onMounted(() => {
  actualizarCuentaAtras()
  temporizador = setInterval(actualizarCuentaAtras, 1000)
})

onUnmounted(() => {
  if (temporizador) {
    clearInterval(temporizador)
  }
})
</script>

<template>
  <!-- Cabecera a pantalla completa con foto de concierto y degradado encima -->
  <header
    id="inicio"
    class="relative min-h-screen flex flex-col justify-between text-white bg-cover bg-center"
    :style="{ backgroundImage: `url(${imagenFondo})` }"
  >
    <!-- Capa de degradado festivo sobre la fotografía -->
    <div
      class="absolute inset-0 bg-gradient-to-tr from-rose-700/85 via-purple-900/75 to-amber-500/70"
      aria-hidden="true"
    ></div>

    <!-- Barra superior -->
    <nav
      class="relative z-10 w-full bg-black/25 backdrop-blur-sm border-b border-white/15"
      aria-label="Navegación principal"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#inicio" class="font-extrabold tracking-wider text-base">
          {{ info.nombre }}
        </a>

        <div class="flex items-center gap-6 text-sm font-semibold">
          <a href="#cartel" class="hover:text-amber-300 transition duration-200">Cartel</a>
          <a href="#programacion" class="hover:text-amber-300 transition duration-200">Programación</a>
          <a
            href="#entradas"
            class="px-4 py-1.5 bg-amber-400 text-gray-950 font-bold hover:bg-amber-300 transition duration-200"
          >
            Entradas
          </a>
        </div>
      </div>
    </nav>

    <!-- Bloque central -->
    <div class="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center">
      <p class="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-widest font-bold text-amber-300 mb-4">
        <span class="w-2 h-2 rounded-full bg-amber-300 animate-pulse" aria-hidden="true"></span>
        {{ info.edicion }} · {{ info.ubicacion }}
      </p>

      <h1 class="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-none mb-5">
        {{ info.nombre }}
      </h1>

      <p class="text-lg sm:text-2xl font-semibold text-white/95 mb-8">
        {{ info.fechas }}
      </p>

      <div class="flex flex-wrap justify-center gap-4">
        <a
          href="#entradas"
          class="px-8 py-3.5 bg-amber-400 text-gray-950 font-extrabold text-sm sm:text-base uppercase tracking-wide hover:bg-amber-300 hover:scale-105 transition duration-200"
        >
          Comprar entradas
        </a>
        <a
          href="#cartel"
          class="px-8 py-3.5 border-2 border-white text-white font-bold text-sm sm:text-base uppercase tracking-wide hover:bg-white hover:text-gray-950 transition duration-200"
        >
          Ver cartel
        </a>
      </div>
    </div>

    <!-- Franja inferior de cuenta atrás de extremo a extremo -->
    <div class="relative z-10 bg-black/50 backdrop-blur-sm border-t border-white/15">
      <div class="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 text-center">
        <div class="py-5 px-4">
          <p class="text-3xl sm:text-4xl font-black text-amber-300 tabular-nums">{{ cuentaAtras.dias }}</p>
          <p class="text-xs uppercase tracking-widest text-white/80 mt-1">Días</p>
        </div>
        <div class="py-5 px-4">
          <p class="text-3xl sm:text-4xl font-black text-amber-300 tabular-nums">{{ cuentaAtras.horas }}</p>
          <p class="text-xs uppercase tracking-widest text-white/80 mt-1">Horas</p>
        </div>
        <div class="py-5 px-4">
          <p class="text-3xl sm:text-4xl font-black text-amber-300 tabular-nums">{{ cuentaAtras.minutos }}</p>
          <p class="text-xs uppercase tracking-widest text-white/80 mt-1">Minutos</p>
        </div>
        <div class="py-5 px-4">
          <p class="text-3xl sm:text-4xl font-black text-amber-300 tabular-nums">{{ cuentaAtras.segundos }}</p>
          <p class="text-xs uppercase tracking-widest text-white/80 mt-1">Segundos</p>
        </div>
      </div>
    </div>
  </header>
</template>
