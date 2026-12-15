# TW-V1 — Página de un festival (SOLARIS FEST)

Proyecto de la actividad **TW-V1** (*Desarrollo de interfaces con Bootstrap y Tailwind · React, Vue.js y Angular*). Se trata de la web promocional de un festival de música (*SOLARIS FEST*) desarrollada con **Vue.js 3**, **Vite** y **Tailwind CSS**, con componentes SFC (`<script setup>`) y diseño responsive.

## Instalación y ejecución

Requisitos previos: tener instalado Node.js (versión LTS) y npm.

```bash
# 1. Clonar el repositorio y entrar en la carpeta del proyecto
git clone https://github.com/Miriam-Nav/tw-v1-navalon.git
cd tw-v1-navalon

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Estructura de componentes

Los datos estáticos del festival (`info`, `artistas`, `programacion` y `entradas`) están centralizados en `src/data/festival.js`. El componente raíz `src/App.vue` los importa y los pasa a los 5 componentes hijos mediante **props**:

- **`HeroFestival.vue`** (`src/components/HeroFestival.vue`): cabecera a pantalla completa (`min-h-screen`) con fotografía de concierto, capa en degradado (`bg-gradient-to-tr`), barra superior con enlaces rápidos, título, fechas y cuenta atrás en tiempo real hasta la fecha del festival. La cuenta atrás utiliza `ref` para el estado reactivo, `onMounted` con `setInterval` cada segundo para actualizar días, horas, minutos y segundos, y `onUnmounted` con `clearInterval` para limpiar el temporizador al desmontar el componente.
- **`CartelArtistas.vue`** (`src/components/CartelArtistas.vue`): rejilla responsive (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`) generada con `v-for` y `:key` que muestra cada artista con su imagen, nombre, género, día de actuación y etiqueta `Cabeza de cartel` con `v-if`.
- **`Programacion.vue`** (`src/components/Programacion.vue`): muestra la programación por días con pestañas interactivas controladas mediante `ref(0)` y `:class` dinámico en la pestaña activa, listando las actuaciones del día seleccionado con `v-for`.
- **`Entradas.vue`** (`src/components/Entradas.vue`): tarjetas de precios en rejilla responsive (`grid-cols-1 md:grid-cols-3 gap-8`) generadas con `v-for`. Utiliza clases dinámicas con `:class` según `entrada.recomendada` para destacar visualmente el abono recomendado (`border-2 border-amber-400`, fondo en degradado y `md:scale-105`), además de `v-if` para la etiqueta `Recomendada`.
- **`FooterFestival.vue`** (`src/components/FooterFestival.vue`): pie de página con nombre del festival, año actual calculado con `new Date().getFullYear()`, enlaces rápidos a las secciones y redes sociales con `aria-label`.

## Ampliaciones implementadas

- **Pestañas por día en la programación**: cambio interactivo entre *Viernes 16*, *Sábado 17* y *Domingo 18* en `Programacion.vue` usando `ref` y `:class`.
- **Animaciones y transiciones**: uso de `animate-pulse` (en el indicador de la cabecera y la etiqueta de entrada recomendada) y `transition` con `duration-200` / `duration-300` en botones, enlaces y tarjetas (`hover:-translate-y-1`, `hover:scale-105`).

## Origen de recursos y referencias

- **Imágenes**: fotografías libres de derechos obtenidas de [Unsplash](https://unsplash.com).
- **Documentación oficial**: [Vue.js](https://vuejs.org/guide) y [Tailwind CSS](https://tailwindcss.com/docs).
- **Apoyo de IA**: se ha utilizado asistencia de IA para resolver dudas de Vue y Tailwind CSS, organizar los componentes y revisar la accesibilidad básica.
