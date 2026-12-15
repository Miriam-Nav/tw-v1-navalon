<script setup>
import { ref } from 'vue'

// Recibe el array de programación por props
defineProps({
  programacion: {
    type: Array,
    required: true,
  },
})

// Guarda el índice del día seleccionado
const diaSeleccionado = ref(0)
</script>

<template>
  <!-- Programación por días -->
  <section id="programacion" class="py-16 px-4 bg-gray-950 text-white">
    <div class="max-w-4xl mx-auto">
      <div class="mb-8">
        <p class="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
          Horarios y escenarios
        </p>
        <h2 class="text-3xl sm:text-4xl font-black uppercase tracking-tight">
          Programación
        </h2>
      </div>

      <!-- Pestañas de días -->
      <div class="flex flex-wrap gap-3 mb-8" role="tablist" aria-label="Días del festival">
        <button
          v-for="(dia, index) in programacion"
          :key="dia.dia"
          type="button"
          role="tab"
          :aria-selected="diaSeleccionado === index"
          @click="diaSeleccionado = index"
          class="px-5 py-2.5 rounded text-sm font-bold uppercase tracking-wider transition duration-200 cursor-pointer"
          :class="
            diaSeleccionado === index
              ? 'bg-amber-400 text-gray-950'
              : 'bg-gray-900 text-gray-300 border border-gray-800 hover:bg-gray-800 hover:text-white'
          "
        >
          {{ dia.dia }}
        </button>
      </div>

      <!-- Actuaciones del día activo -->
      <div class="flex flex-col gap-4">
        <div
          v-for="evento in programacion[diaSeleccionado].eventos"
          :key="evento.hora + evento.actividad"
          class="bg-gray-900 border border-gray-800 rounded p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div class="flex items-center gap-4">
            <span class="font-mono text-lg font-bold text-amber-400">
              {{ evento.hora }}
            </span>
            <h3 class="text-base sm:text-lg font-semibold text-white">
              {{ evento.actividad }}
            </h3>
          </div>

          <span class="text-xs font-semibold uppercase tracking-wider text-rose-300 bg-rose-950/60 border border-rose-800/60 px-3 py-1 rounded self-start sm:self-auto">
            {{ evento.escenario }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
