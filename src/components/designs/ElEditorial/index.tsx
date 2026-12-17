/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  DISEÑO 3 · EL EDITORIAL
 * ─────────────────────────────────────────────────────────────────────────────
 *  Experiencia: composición tipográfica moderna, estilo revista de lujo.
 *  - Grid asimétrico visible con columnas de distintos anchos.
 *  - Tipografía como elemento gráfico: nombres en tamaño display.
 *  - Scroll continuo con animaciones de entrada por viewport.
 *  - Módulos opcionales como bloques editoriales integrados al grid.
 *
 *  TODO: implementar componente completo en la siguiente fase.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { DisenoProps } from '../../../types'

export default function ElEditorial({ graduado, tema }: DisenoProps) {
  return (
    <div style={{ color: tema.textoPrimario, background: tema.fondoProfundo }}>
      <p style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        [Diseño: El Editorial] · {graduado.nombreCompleto}
      </p>
    </div>
  )
}
