<script setup>
// Recibe el array de artistas por props
defineProps({
  artistas: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <!-- Cartel de artistas -->
  <section id="cartel" class="py-16 px-4 max-w-7xl mx-auto">
    <div class="mb-10">
      <p class="text-xs font-bold uppercase tracking-widest text-rose-600 mb-2">
        Line-up oficial
      </p>
      <h2 class="text-3xl sm:text-4xl font-black uppercase tracking-tight text-gray-950">
        Cartel de artistas
      </h2>
    </div>

    <!-- Rejilla de 1 columna en móvil, 2 en tablet y 3 en escritorio -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="artista in artistas"
        :key="artista.id"
        class="bg-gradient-to-b from-purple-950 to-rose-950 text-white rounded overflow-hidden border border-rose-900/50 transition duration-300 hover:-translate-y-1"
      >
        <img
          :src="artista.imagen"
          :alt="artista.nombre"
          class="w-full h-56 object-cover"
        />

        <div class="p-5 flex flex-col gap-2">
          <!-- Etiqueta de cabeza de cartel -->
          <span
            v-if="artista.cabezaDeCartel"
            class="self-start text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-amber-400 text-gray-950"
          >
            Cabeza de cartel
          </span>

          <h3 class="text-xl font-bold">{{ artista.nombre }}</h3>
          <p class="text-sm text-gray-300">{{ artista.genero }}</p>
          <p class="text-xs font-semibold uppercase tracking-wider text-amber-300 mt-1">
            {{ artista.dia }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
