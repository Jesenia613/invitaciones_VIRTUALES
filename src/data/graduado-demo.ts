/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  DATOS DE PRUEBA · GRADUADO DEMO
 * ─────────────────────────────────────────────────────────────────────────────
 *  Usado durante el desarrollo para construir y probar las tres propuestas
 *  visuales sin conexión a Supabase.
 *
 *  La estructura es idéntica al esquema de BD: cuando se conecte Supabase,
 *  el adaptador en src/lib/data.ts devuelve exactamente este mismo tipo.
 *  Los componentes de diseño no saben ni notarán el cambio.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { GraduadoData, TemaColor } from '../types'

// ─── TEMAS DE EJEMPLO ─────────────────────────────────────────────────────────
// Muestra que el mismo diseño acepta colores distintos.

export const temaDorado: TemaColor = {
  fondoProfundo:       '#071638',
  superficie:          '#F4F0DF',
  acento:              '#C69A43',
  textoPrimario:       '#F4F0DF',
  textoSecundario:     '#C69A43',
  textoSobreSuperficie:'#071638',
}

export const temaEsmeralda: TemaColor = {
  fondoProfundo:       '#0A2E1A',
  superficie:          '#F0F7F2',
  acento:              '#2E7D52',
  textoPrimario:       '#F0F7F2',
  textoSecundario:     '#6DBF8A',
  textoSobreSuperficie:'#0A2E1A',
}

export const temaVioleta: TemaColor = {
  fondoProfundo:       '#1A0A2E',
  superficie:          '#F5F0FF',
  acento:              '#7C3AED',
  textoPrimario:       '#F5F0FF',
  textoSecundario:     '#A78BFA',
  textoSobreSuperficie:'#1A0A2E',
}

// ─── GRADUADO DE PRUEBA ───────────────────────────────────────────────────────

export const graduadoDemo: GraduadoData = {
  id:              'demo-001',
  slug:            'sofia-mendoza-2026',
  nombreCompleto:  'Sofía Mendoza Vargas',
  iniciales:       'S.M.V.',
  anio:            2026,
  foto: {
    src: '/images/demo/bachiller.jpg',
    alt: 'Retrato de Sofía Mendoza Vargas',
  },

  colegio: {
    nombre:    'Colegio Nacional San Martín',
    monograma: 'CSM',
    logo: {
      src: '/images/demo/logo-colegio.png',
      alt: 'Escudo del Colegio Nacional San Martín',
    },
    lema: 'Promoción Luminis 2026',
  },

  evento: {
    kicker:     'Promoción Luminis · Bachiller 2026',
    titulo:     'Mi Graduación',
    fechaISO:   '2026-12-20T18:00:00-04:00',
    cierreISO:  '2026-12-20T23:59:59-04:00',
    fechaLabel: 'Sábado 20 de Diciembre de 2026',
    fechaCorta: '20 · 12 · 2026',
    horaLabel:  '18:00 hrs',
    diaLabel:   'Sábado',
    bloques: [
      {
        etiqueta:    'Acto Académico',
        titulo:      'Ceremonia de Graduación',
        hora:        '18:00 hrs',
        descripcion: 'Entrega de diplomas, palabras de despedida y fotografía oficial con la promoción.',
        icono:       'ceremony',
        venue: {
          nombre:    'Teatro Municipal',
          direccion: 'Av. Principal 150',
          ciudad:    'Santa Cruz, Bolivia',
          mapsUrl:   'https://maps.google.com',
          nota:      'Te pedimos llegar 15 minutos antes.',
        },
      },
      {
        etiqueta:    'Recepción',
        titulo:      'Cena de Celebración',
        hora:        '20:00 hrs',
        descripcion: 'Brindis, cena y baile con familiares e invitados.',
        icono:       'reception',
        venue: {
          nombre:    'Salón Gran Palacio',
          direccion: 'Calle Flores 220',
          ciudad:    'Santa Cruz, Bolivia',
          mapsUrl:   'https://maps.google.com',
        },
      },
    ],
  },

  invitacion: 'Cada esfuerzo, cada madrugada y cada sueño compartido hoy florecen en este logro. Quiero celebrar contigo el inicio de una nueva etapa.',
  firma:      'Con cariño y gratitud',

  dedicatoria: {
    kicker:   'Dedicatoria',
    titulo:   'Gracias por estar',
    parrafos: [
      'A mis padres, por ser mi pilar en cada paso y por creer en mí incluso en los días más difíciles.',
      'A mis profesores y compañeros de la Promoción Luminis 2026, por las enseñanzas y los recuerdos que llevaré siempre.',
    ],
    cita:    'Hoy cierro un capítulo inolvidable con el orgullo de llevar conmigo el cariño de quienes hicieron posible este sueño.',
    firma:   'Sofía Mendoza · Santa Cruz',
  },

  timeline: {
    titulo:    'Itinerario de la noche',
    subtitulo: 'Programa',
    entradas: [
      { hora: '17:45', titulo: 'Llegada',           descripcion: 'Recepción en el Teatro Municipal.',                    icono: 'arrival'  },
      { hora: '18:00', titulo: 'Acto Académico',    descripcion: 'Ingreso de la promoción e himnos oficiales.',          icono: 'ceremony' },
      { hora: '19:30', titulo: 'Entrega Diplomas',  descripcion: 'Proclamación de bachilleres y reconocimientos.',       icono: 'toast'    },
      { hora: '20:00', titulo: 'Cena',              descripcion: 'Brindis de honor y cena con familiares.',              icono: 'dinner'   },
      { hora: '22:00', titulo: 'Celebración',       descripcion: 'Baile y cierre de esta noche especial.',               icono: 'party'    },
    ],
  },

  galeria: {
    titulo:    'Mis recuerdos',
    subtitulo: 'Galería',
    fotos: [
      { src: '/images/demo/galeria-1.jpg', alt: 'Sofía con sus compañeras frente al colegio', caption: 'Compañeras de siempre',    ratio: 'landscape' },
      { src: '/images/demo/galeria-2.jpg', alt: 'Sofía en el día de la graduación',           caption: 'El gran día',              ratio: 'portrait'  },
      { src: '/images/demo/galeria-3.jpg', alt: 'La promoción Luminis 2026',                  caption: 'Promoción Luminis 2026',   ratio: 'portrait'  },
      { src: '/images/demo/galeria-4.jpg', alt: 'Festejo con la familia',                     caption: 'Familia y amigos',         ratio: 'landscape' },
    ],
    notaCompartir: 'Comparte tus fotos con #MiGraduacion2026',
  },

  dressCode: {
    titulo:      'Formal / Elegante',
    subtitulo:   'Dress Code',
    descripcion: 'Vestimenta formal: traje o smoking para ellos, vestido largo o cóctel para ellas.',
    sugeridos: [
      { nombre: 'Azul marino',  hex: '#071638' },
      { nombre: 'Dorado',       hex: '#C69A43' },
      { nombre: 'Marfil',       hex: '#F4F0DF' },
      { nombre: 'Vino',         hex: '#5B1A2B' },
    ],
    evitar: [
      { nombre: 'Denim',   hex: '#3B5B7A' },
      { nombre: 'Neones',  hex: '#39FF14' },
    ],
    notaEvitar: 'Por favor evita denim, calzado deportivo y colores neón.',
  },

  rsvp: {
    whatsapp:         '59171000000',
    whatsappDisplay:  '+591 710 00000',
    fechaLimite:      '15 de Diciembre de 2026',
    titulo:           'Confirmar asistencia',
    subtitulo:        'RSVP',
    intro:            'Tu presencia hará especial esta noche. Confírmame antes de la fecha límite.',
    maxAcompanantes:  4,
    plantillaMensaje: 'Hola, confirmo mi asistencia a la graduación de *{graduado}*.\n\n• Invitado: {nombre}\n• Acompañantes: {acompanantes}',
  },

  musica: {
    activa:  true,
    src:     '/audio/demo-music.mp3',
    volumen: 0.3,
  },

  bienvenida: {
    eyebrow:    'Te invito a mi graduación',
    botonLabel: 'Abrir Invitación',
    hint:       'Con cariño, para ti',
  },

  cerrado: {
    titulo:  'Esta invitación ha finalizado',
    mensaje: 'Gracias por haber sido parte de este día tan especial.',
  },

  footer: {
    cita:      'Gracias por ser parte de este camino. Lo que hoy celebro también te pertenece.',
    citaAutor: 'Sofía Mendoza Vargas',
    firma:     'Con cariño y gratitud',
  },

  // ── Diseño y color activos ──────────────────────────────────────────────
  diseno: 'el-sobre',
  tema:   temaDorado,
}

export default graduadoDemo
