/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONTRATO DE DATOS · INVITACIONES VIRTUALES DE GRADUACIÓN
 * ─────────────────────────────────────────────────────────────────────────────
 *  Este archivo define los tipos que usan TODOS los componentes de diseño.
 *  Los componentes nunca importan desde Supabase directamente: reciben estos
 *  tipos como props. Cuando se conecte la BD, solo cambia el adaptador en
 *  src/lib/data.ts, no los componentes.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── TEMA DE COLOR ────────────────────────────────────────────────────────────
// Independiente del diseño. Cualquier propuesta acepta cualquier tema.

export interface TemaColor {
  /** Color dominante: fondo del sobre, escena de apertura, bloques grandes */
  fondoProfundo: string
  /** Superficies elevadas: tarjeta interior, paneles, overlays */
  superficie: string
  /** Acento: botones, filetes, ornamentos, detalles */
  acento: string
  /** Texto sobre fondoProfundo */
  textoPrimario: string
  /** Texto secundario, etiquetas, párrafos */
  textoSecundario: string
  /** Texto sobre superficie */
  textoSobreSuperficie: string
}

// ─── DISEÑO SELECCIONADO ──────────────────────────────────────────────────────

export type DisenoId = 'el-sobre' | 'las-escenas' | 'el-editorial'

// ─── ENTIDADES DE DATOS ───────────────────────────────────────────────────────

export interface ImageAsset {
  src: string
  alt: string
}

export interface Venue {
  nombre: string
  direccion: string
  ciudad: string
  mapsUrl: string
  nota?: string
}

export type TimelineIcon = 'arrival' | 'ceremony' | 'toast' | 'dinner' | 'party'

export interface TimelineEntry {
  hora: string
  titulo: string
  descripcion: string
  icono: TimelineIcon
}

export type GalleryRatio = 'portrait' | 'tall' | 'square' | 'landscape'

export interface FotoGaleria extends ImageAsset {
  caption: string
  ratio: GalleryRatio
}

export interface BloqueEvento {
  etiqueta: string
  titulo: string
  hora: string
  descripcion: string
  venue: Venue
  icono: 'ceremony' | 'reception'
}

// ─── DATOS DEL GRADUADO ───────────────────────────────────────────────────────
// Esta interfaz mapea 1:1 con la tabla `graduado` + `invitacion` de Supabase.

export interface GraduadoData {
  // Identidad
  id: string
  slug: string
  nombreCompleto: string
  iniciales: string
  anio: number
  foto: ImageAsset

  // Institución
  colegio: {
    nombre: string
    monograma: string
    logo: ImageAsset
    lema: string
  }

  // Evento
  evento: {
    kicker: string
    titulo: string
    fechaISO: string
    cierreISO: string
    fechaLabel: string
    fechaCorta: string
    horaLabel: string
    diaLabel: string
    bloques: BloqueEvento[]
  }

  // Contenido personal
  invitacion: string
  firma: string
  dedicatoria: {
    kicker: string
    titulo: string
    parrafos: string[]
    cita: string
    firma: string
  }

  // Secciones opcionales
  timeline?: {
    titulo: string
    subtitulo: string
    entradas: TimelineEntry[]
  }

  galeria?: {
    titulo: string
    subtitulo: string
    fotos: FotoGaleria[]
    notaCompartir?: string
  }

  dressCode?: {
    titulo: string
    subtitulo: string
    descripcion: string
    sugeridos: Array<{ nombre: string; hex: string }>
    evitar: Array<{ nombre: string; hex: string }>
    notaEvitar: string
  }

  // RSVP y contacto
  rsvp: {
    whatsapp: string
    whatsappDisplay: string
    fechaLimite: string
    titulo: string
    subtitulo: string
    intro: string
    maxAcompanantes: number
    plantillaMensaje: string
  }

  // Música
  musica?: {
    activa: boolean
    src: string
    volumen: number
  }

  // Textos de UI
  bienvenida: {
    eyebrow: string
    botonLabel: string
    hint: string
  }

  cerrado: {
    titulo: string
    mensaje: string
  }

  footer: {
    cita: string
    citaAutor: string
    firma: string
  }

  // ── Configuración de diseño y color ──────────────────────────────────────
  // Estos campos vienen de la tabla `invitacion` en Supabase.
  // Durante la demo, se toman de los datos ficticios.

  diseno: DisenoId
  tema: TemaColor
}

// ─── CUPOS E INVITADOS ────────────────────────────────────────────────────────
// Solo se usan en el panel de administración, no en las invitaciones públicas.

export type EstadoInvitado = 'pendiente' | 'confirmado' | 'declinado'

export interface Invitado {
  id: string
  invitacionId: string
  nombre: string
  telefono: string
  estado: EstadoInvitado
  creadoEn: string
}

export interface ResumenCupos {
  cuposAsignados: number
  cuposConfirmados: number   // COUNT(invitados WHERE estado = 'confirmado')
  cuposDisponibles: number   // cuposAsignados - cuposConfirmados
  afouroGlobalAgotado: boolean
}

// ─── PROPS BASE DE LOS DISEÑOS ────────────────────────────────────────────────
// Todos los componentes de diseño reciben estas props. Nada más.
//
// NOTA — redundancia intencional entre `tema` y `graduado.tema`:
//   Ambos apuntan al mismo objeto. `tema` es azúcar sintáctico para que los
//   componentes escriban `tema.acento` en lugar de `graduado.tema.acento`.
//   FUENTE DE REFERENCIA: `graduado.tema` es la fuente autoritativa.
//   Si en algún momento los dos difieren (un bug de construcción de props),
//   `graduado.tema` prevalece. Los componentes deben usar `tema` para leer
//   y nunca mutar ninguno de los dos.

export interface DisenoProps {
  graduado: GraduadoData
  // tema ya viene dentro de graduado.tema, pero se expone aquí
  // como azúcar sintáctico para que los componentes no naveguen deep.
  tema: TemaColor
}
