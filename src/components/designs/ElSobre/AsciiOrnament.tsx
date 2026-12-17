/**
 * Ornamentos ASCII como elementos decorativos.
 * Se posicionan absolutamente dentro del espacio 3D de la tarjeta.
 */

interface AsciiOrnamentProps {
  tipo: 'borde-top' | 'borde-bottom' | 'birrete' | 'estrella' | 'lateral'
  color: string
  opacidad?: number
  escala?: number
}

const ORNAMENTOS = {
  'borde-top': `
╔══════════════════════════════════════╗
║  ✦  ·  ·  ·  ·  ·  ·  ·  ·  ·  ✦  ║`,

  'borde-bottom': `
║  ✦  ·  ·  ·  ·  ·  ·  ·  ·  ·  ✦  ║
╚══════════════════════════════════════╝`,

  'birrete': `
     ___________
    /           \\
   /  ___________\\
   \\  |     |   /
    \\ |_____|  /
     \\_________/
         |
      ___▼___
     |  🎓  |`,

  'estrella': `  ✦  ·  ✦
·   ★   ·
  ✦  ·  ✦`,

  'lateral': `
║
║
◆
║
║`,
}

export default function AsciiOrnament({
  tipo,
  color,
  opacidad = 0.45,
  escala = 1,
}: AsciiOrnamentProps) {
  return (
    <pre
      aria-hidden="true"
      style={{
        fontFamily: '"Courier New", Courier, monospace',
        fontSize: `${0.55 * escala}rem`,
        lineHeight: 1.4,
        color,
        opacity: opacidad,
        margin: 0,
        padding: 0,
        userSelect: 'none',
        pointerEvents: 'none',
        whiteSpace: 'pre',
        letterSpacing: '0.05em',
      }}
    >
      {ORNAMENTOS[tipo]}
    </pre>
  )
}
