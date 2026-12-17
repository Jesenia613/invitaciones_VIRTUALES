/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  DISEÑO 2 · LAS ESCENAS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Experiencia: narrativa por cortes cinematográficos.
 *  - Pantallas fullscreen con scroll snap.
 *  - Cada escena tiene su propia composición interna.
 *  - Transiciones entre escenas: fade, slide, zoom según la intención.
 *  - El usuario siente que ve algo, no que lee algo.
 *
 *  TODO: implementar componente completo en la siguiente fase.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { DisenoProps } from '../../../types'

export default function LasEscenas({ graduado, tema }: DisenoProps) {
  return (
    <div style={{ color: tema.textoPrimario, background: tema.fondoProfundo }}>
      <p style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        [Diseño: Las Escenas] · {graduado.nombreCompleto}
      </p>
    </div>
  )
}
