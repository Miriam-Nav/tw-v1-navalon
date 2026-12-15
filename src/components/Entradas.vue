<script setup>
// Recibe el array de entradas por props
defineProps({
  entradas: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <!-- Entradas y abonos -->
  <section id="entradas" class="py-16 px-4 max-w-7xl mx-auto">
    <div class="mb-10">
      <p class="text-xs font-bold uppercase tracking-widest text-rose-600 mb-2">
        Consigue tu pase
      </p>
      <h2 class="text-3xl sm:text-4xl font-black uppercase tracking-tight text-gray-950">
        Entradas y abonos
      </h2>
    </div>

    <!-- Rejilla de precios con la opción recomendada destacada -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
      <article
        v-for="entrada in entradas"
        :key="entrada.id"
        class="rounded p-6 sm:p-8 transition duration-300 flex flex-col"
        :class="
          entrada.recomendada
            ? 'border-2 border-amber-400 bg-gradient-to-b from-purple-950 to-rose-950 text-white shadow-lg md:scale-105'
            : 'border border-gray-200 bg-white text-gray-900'
        "
      >
        <!-- Etiqueta para la entrada recomendada -->
        <span
          v-if="entrada.recomendada"
          class="self-start text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded bg-amber-400 text-gray-950 mb-4 animate-pulse"
        >
          Recomendada
        </span>

        <h3 class="text-xl font-bold">{{ entrada.nombre }}</h3>
        <p class="text-4xl font-black mt-3 mb-2">
          {{ entrada.precio }} €
        </p>
        <p
          class="text-sm mb-6"
          :class="entrada.recomendada ? 'text-rose-100/90' : 'text-gray-600'"
        >
          {{ entrada.descripcion }}
        </p>

        <!-- Lista de ventajas -->
        <ul class="flex flex-col gap-2.5 text-sm mb-8 flex-1">
          <li
            v-for="ventaja in entrada.ventajas"
            :key="ventaja"
            class="flex items-start gap-2"
          >
            <span
              class="font-bold"
              :class="entrada.recomendada ? 'text-amber-300' : 'text-rose-600'"
              aria-hidden="true"
            >
              ✓
            </span>
            <span>{{ ventaja }}</span>
          </li>
        </ul>

        <!-- Botón de compra -->
        <button
          type="button"
          class="w-full py-3 px-4 rounded font-bold text-sm uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200 cursor-pointer"
          :class="
            entrada.recomendada
              ? 'bg-amber-400 text-gray-950 hover:bg-amber-300 focus:ring-amber-400'
              : 'bg-purple-950 text-white hover:bg-rose-900 focus:ring-purple-900'
          "
        >
          Seleccionar entrada
        </button>
      </article>
    </div>
  </section>
</template>
