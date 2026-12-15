// Datos generales, cartel, programación y entradas del festival
export const festival = {
  info: {
    nombre: 'SOLARIS FEST',
    edicion: 'Edición 2027',
    fechas: '16, 17 y 18 de julio de 2027',
    ubicacion: 'La Marina de Valencia',
    fechaObjetivo: '2027-07-16T18:00:00',
  },
  artistas: [
    {
      id: 1,
      nombre: 'Los Planetas del Sur',
      genero: 'Indie Rock',
      dia: 'Viernes 16',
      imagen: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80',
      cabezaDeCartel: true,
    },
    {
      id: 2,
      nombre: 'Nora & The Waves',
      genero: 'Synth Pop',
      dia: 'Viernes 16',
      imagen: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
      cabezaDeCartel: false,
    },
    {
      id: 3,
      nombre: 'Kairo Beats',
      genero: 'Electrónica',
      dia: 'Sábado 17',
      imagen: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
      cabezaDeCartel: true,
    },
    {
      id: 4,
      nombre: 'Mar de Fondo',
      genero: 'Pop Alternativo',
      dia: 'Sábado 17',
      imagen: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80',
      cabezaDeCartel: false,
    },
    {
      id: 5,
      nombre: 'Alma Eléctrica',
      genero: 'Rock Alternativo',
      dia: 'Domingo 18',
      imagen: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      cabezaDeCartel: true,
    },
    {
      id: 6,
      nombre: 'Tardeo Club DJs',
      genero: 'House / Disco',
      dia: 'Domingo 18',
      imagen: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
      cabezaDeCartel: false,
    },
  ],
  programacion: [
    {
      dia: 'Viernes 16',
      fecha: '16 de julio',
      eventos: [
        { hora: '18:30', actividad: 'Apertura de puertas y DJ set bienvenida', escenario: 'Escenario Puerto' },
        { hora: '20:00', actividad: 'Nora & The Waves', escenario: 'Escenario Sol' },
        { hora: '22:30', actividad: 'Los Planetas del Sur', escenario: 'Escenario Principal' },
      ],
    },
    {
      dia: 'Sábado 17',
      fecha: '17 de julio',
      eventos: [
        { hora: '19:00', actividad: 'Mar de Fondo', escenario: 'Escenario Sol' },
        { hora: '21:15', actividad: 'Showcase electrónico local', escenario: 'Escenario Puerto' },
        { hora: '23:30', actividad: 'Kairo Beats (Live)', escenario: 'Escenario Principal' },
      ],
    },
    {
      dia: 'Domingo 18',
      fecha: '18 de julio',
      eventos: [
        { hora: '18:00', actividad: 'Tardeo Club DJs', escenario: 'Escenario Puerto' },
        { hora: '20:30', actividad: 'Alma Eléctrica', escenario: 'Escenario Principal' },
        { hora: '22:45', actividad: 'Cierre de edición y sesión final', escenario: 'Escenario Principal' },
      ],
    },
  ],
  entradas: [
    {
      id: 1,
      nombre: 'Entrada de Día',
      precio: 35,
      descripcion: 'Acceso completo durante una jornada a elegir (viernes, sábado o domingo).',
      ventajas: [
        'Acceso a todos los escenarios del día',
        'Zona gastronómica y barras',
        'Pulsera conmemorativa',
      ],
      recomendada: false,
    },
    {
      id: 2,
      nombre: 'Abono General 3 Días',
      precio: 79,
      descripcion: 'La mejor opción para vivir el festival completo de viernes a domingo.',
      ventajas: [
        'Acceso a los 3 días y todos los escenarios',
        'Reacceso libre al recinto',
        'Acceso a zona de descanso con sombra',
        'Vaso reutilizable oficial incluido',
      ],
      recomendada: true,
    },
    {
      id: 3,
      nombre: 'Abono VIP',
      precio: 139,
      descripcion: 'Experiencia premium con acceso rápido y zonas reservadas frente al escenario.',
      ventajas: [
        'Todo lo incluido en el Abono General',
        'Carril rápido sin colas en la entrada',
        'Plataforma elevada con vistas y barra exclusiva',
        '2 consumiciones de bienvenida',
      ],
      recomendada: false,
    },
  ],
}
