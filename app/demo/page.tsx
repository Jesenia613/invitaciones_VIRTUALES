/**
 * Página de demostración de El Sobre.
 * Accesible en /demo sin necesidad de slug ni base de datos.
 * Permite cambiar el tema de color desde la URL: /demo?tema=esmeralda
 */

import ElSobre from '@/src/components/designs/ElSobre'
import { graduadoDemo, temaDorado, temaEsmeralda, temaVioleta } from '@/src/data/graduado-demo'

const TEMAS = {
  dorado:    temaDorado,
  esmeralda: temaEsmeralda,
  violeta:   temaVioleta,
}

// Datos del graduado para esta demo, con el nombre pedido
const graduadoValentina = {
  ...graduadoDemo,
  nombreCompleto: 'Valentina Rojas',
  iniciales: 'V.R.',
  evento: {
    ...graduadoDemo.evento,
    fechaISO:   '2027-03-20T19:00:00-04:00',
    cierreISO:  '2027-03-20T23:59:59-04:00',
    fechaLabel: 'Viernes 20 de Marzo de 2027',
    fechaCorta: '20 · 03 · 2027',
    horaLabel:  '19:00 hrs',
    diaLabel:   'Viernes',
    bloques: [{
      ...graduadoDemo.evento.bloques[0],
      venue: {
        nombre:    'Salón de Eventos Los Jardines',
        direccion: 'Avenida de la Celebración',
        ciudad:    'Santa Cruz de la Sierra',
        mapsUrl:   'https://maps.google.com/?q=Santa+Cruz+de+la+Sierra',
        nota:      'Te pedimos llegar 15 minutos antes.',
      },
    }],
  },
}

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ tema?: string }>
}) {
  const params = await searchParams
  const temaKey = (params.tema ?? 'dorado') as keyof typeof TEMAS
  const tema = TEMAS[temaKey] ?? temaDorado

  const graduado = { ...graduadoValentina, tema, diseno: 'el-sobre' as const }

  return <ElSobre graduado={graduado} tema={tema} />
}
