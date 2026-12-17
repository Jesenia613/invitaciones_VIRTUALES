/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  DISEÑO 1 · EL SOBRE (Tarjeta Pop-up Tridimensional)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Inspiración: tarjetas físicas desplegables de papel.
 *
 *  CONCEPTO VISUAL
 *  Una tarjeta cerrada reposa centrada en pantalla. Al abrirla, sus páginas
 *  giran sobre el eje Y (rotateY) como un libro, revelando un interior con
 *  capas que emergen hacia el espectador (transform-style: preserve-3d).
 *  Los elementos decorativos son ASCII Art posicionados en el espacio 3D
 *  como si fueran relieves impresos en el papel. Las fotos y logotipos son
 *  elementos PNG normales integrados en las superficies de la tarjeta.
 *
 *  ESTRUCTURA DE CAPAS
 *  ┌─────────────────────────────────────────────────┐
 *  │  Portada (tapa delantera, rotateY 0°→ -180°)    │
 *  │  Interior izquierdo (página par, estática)       │
 *  │  Interior derecho  (página impar, con scroll)    │
 *  │    └── Capas emergentes (translateZ positivo)    │
 *  │         ├── Ornamento ASCII (elemento <pre>)     │
 *  │         ├── Foto del graduado (PNG)              │
 *  │         └── Texto del evento                    │
 *  │  Contraportada (tapa trasera, visible al abrir)  │
 *  └─────────────────────────────────────────────────┘
 *
 *  TÉCNICA DE ANIMACIÓN
 *  - Contenedor raíz: perspective + transform-style: preserve-3d
 *  - Apertura: rotateY de 0° a -180° en la tapa delantera (600ms ease)
 *  - Capas interiores: translateZ escalonado con stagger de 80ms por capa
 *  - ASCII Art: elemento <pre> con font-family monospace, posición absolute
 *    dentro del espacio 3D, color var(--iv-acento) con opacidad reducida
 *  - Elementos PNG: position absolute sobre las superficies, z-index positivo
 *  - Cierre: animación inversa al hacer clic en la contraportada
 *
 *  NAVEGACIÓN
 *  Todo el contenido de la invitación vive dentro de la tarjeta abierta.
 *  El usuario navega con scroll dentro de la página interior derecha.
 *  No hay secciones fuera del objeto 3D.
 *
 *  COLORES
 *  Todos los colores usan var(--iv-*). El ASCII Art y los filetes decorativos
 *  usan var(--iv-acento). Las superficies de la tarjeta usan var(--iv-superficie).
 *  El fondo exterior (lo que rodea la tarjeta) usa var(--iv-fondo).
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import type { DisenoProps } from '../../../types'
import AsciiOrnament from './AsciiOrnament'
import Countdown from './Countdown'

// ── Destello de apertura ─────────────────────────────────────────────────────
function Destello({ visible, acento }: { visible: boolean; acento: string }) {
  if (!visible) return null
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div style={{
        width: '12rem', height: '12rem',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${acento}cc 0%, ${acento}44 35%, transparent 70%)`,
        animation: 'destello 700ms ease-out forwards',
      }} />
    </div>
  )
}

// ── Portada ───────────────────────────────────────────────────────────────────
function Portada({
  abierta,
  onAbrir,
  tema,
}: {
  abierta: boolean
  onAbrir: () => void
  tema: { fondo: string; superficie: string; acento: string; textoP: string; textoS: string }
}) {
  return (
    <div
      style={{
        position: 'absolute', inset: 0,
        transformStyle: 'preserve-3d',
        transformOrigin: 'left center',
        transform: abierta ? 'rotateY(-180deg)' : 'rotateY(0deg)',
        transition: 'transform 900ms cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: abierta ? 'default' : 'pointer',
        zIndex: abierta ? 0 : 2,
      }}
      onClick={!abierta ? onAbrir : undefined}
      role={!abierta ? 'button' : undefined}
      aria-label={!abierta ? 'Abrir invitación' : undefined}
      tabIndex={!abierta ? 0 : -1}
      onKeyDown={!abierta ? (e) => e.key === 'Enter' && onAbrir() : undefined}
    >
      {/* Cara delantera */}
      <div style={{
        position: 'absolute', inset: 0,
        backfaceVisibility: 'hidden',
        background: `linear-gradient(160deg, ${tema.fondo} 0%, #1a1209 50%, ${tema.fondo} 100%)`,
        borderRadius: '0.75rem',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '2.5rem',
        border: `1px solid ${tema.acento}55`,
        boxShadow: `0 30px 80px -20px ${tema.fondo}99, 0 0 0 1px ${tema.acento}22`,
        overflow: 'hidden',
        gap: '1.5rem',
      }}>
        {/* Fondo: textura de papel con gradiente radial */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 80% 60% at 50% 40%, ${tema.acento}0d 0%, transparent 70%)`,
        }} />

        {/* Ornamento ASCII superior */}
        <div style={{ position: 'absolute', top: '1rem', left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <AsciiOrnament tipo="borde-top" color={tema.acento} opacidad={0.4} />
        </div>

        {/* Birrete central */}
        <div style={{ fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', lineHeight: 1 }}>🎓</div>

        {/* Título */}
        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <p style={{
            fontFamily: 'var(--font-sans, sans-serif)',
            fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: tema.acento,
            margin: '0 0 0.75rem',
            opacity: 0.9,
          }}>
            Promoción Luminis · 2027
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display, Georgia, serif)',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 300,
            color: tema.superficie,
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}>
            ¡Estás<br />invitado!
          </h1>
        </div>

        {/* Filete dorado */}
        <div style={{
          width: '4rem', height: '1px',
          background: `linear-gradient(90deg, transparent, ${tema.acento}, transparent)`,
          zIndex: 1,
        }} />

        {/* Indicación de apertura */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '0.4rem', zIndex: 1,
        }}>
          <span style={{
            fontFamily: 'var(--font-sans, sans-serif)',
            fontSize: 'clamp(0.6rem, 1.4vw, 0.7rem)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: tema.superficie,
            opacity: 0.5,
          }}>
            Toca para abrir
          </span>
          <span style={{ color: tema.acento, opacity: 0.7, fontSize: '1rem', animation: 'flotar 2s ease-in-out infinite' }}>
            ↓
          </span>
        </div>

        {/* Ornamento inferior */}
        <div style={{ position: 'absolute', bottom: '0.75rem', left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <AsciiOrnament tipo="borde-bottom" color={tema.acento} opacidad={0.35} />
        </div>

        {/* Esquinas ornamentales */}
        {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((pos) => {
          const [v, h] = pos.split('-')
          return (
            <div key={pos} aria-hidden style={{
              position: 'absolute',
              [v]: '0.75rem', [h]: '0.75rem',
              width: '1.2rem', height: '1.2rem',
              borderTop:    v === 'top'    ? `1px solid ${tema.acento}88` : 'none',
              borderBottom: v === 'bottom' ? `1px solid ${tema.acento}88` : 'none',
              borderLeft:   h === 'left'   ? `1px solid ${tema.acento}88` : 'none',
              borderRight:  h === 'right'  ? `1px solid ${tema.acento}88` : 'none',
            }} />
          )
        })}
      </div>

      {/* Cara trasera de la portada (visible cuando está girada) */}
      <div style={{
        position: 'absolute', inset: 0,
        backfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        background: tema.superficie,
        borderRadius: '0.75rem',
        border: `1px solid ${tema.acento}22`,
      }} />
    </div>
  )
}

// ── Interior ──────────────────────────────────────────────────────────────────
function Interior({
  abierta,
  graduado,
  tema,
  onCerrar,
}: {
  abierta: boolean
  graduado: DisenoProps['graduado']
  tema: { fondo: string; superficie: string; acento: string; textoP: string; textoS: string; textoSup: string }
  onCerrar: () => void
}) {
  const evento = graduado.evento.bloques[0]

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      borderRadius: '0.75rem',
      overflow: 'hidden',
      border: `1px solid ${tema.acento}22`,
    }}>

      {/* ── Página izquierda ── */}
      <div style={{
        background: `linear-gradient(175deg, ${tema.superficie} 0%, #ede8d4 100%)`,
        padding: 'clamp(1.25rem, 3vw, 2rem)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '1.25rem',
        borderRight: `1px solid ${tema.acento}22`,
        position: 'relative',
        overflow: 'hidden',
      }}>

        {/* Capa emergente: foto */}
        <div style={{
          transform: abierta ? 'translateZ(28px) scale(1)' : 'translateZ(0) scale(0.95)',
          transition: 'transform 700ms 300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          transformStyle: 'preserve-3d',
          width: 'clamp(5rem, 12vw, 8rem)',
          height: 'clamp(5rem, 12vw, 8rem)',
          borderRadius: '50%',
          border: `3px solid ${tema.acento}`,
          boxShadow: `0 8px 24px ${tema.acento}44, 0 0 0 1px ${tema.acento}22`,
          overflow: 'hidden',
          background: `linear-gradient(135deg, ${tema.acento}33, ${tema.acento}11)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>👩‍🎓</span>
        </div>

        {/* Capa emergente: nombre */}
        <div style={{
          transform: abierta ? 'translateZ(20px)' : 'translateZ(0)',
          transition: 'transform 700ms 380ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          transformStyle: 'preserve-3d',
          textAlign: 'center',
        }}>
          <p style={{
            fontFamily: 'var(--font-sans, sans-serif)',
            fontSize: 'clamp(0.55rem, 1.3vw, 0.65rem)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: tema.acento,
            margin: '0 0 0.3rem',
          }}>
            Graduanda
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display, Georgia, serif)',
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
            fontWeight: 400,
            color: tema.textoSup,
            margin: 0,
            lineHeight: 1.2,
          }}>
            {graduado.nombreCompleto}
          </h2>
          <p style={{
            fontFamily: 'var(--font-sans, sans-serif)',
            fontSize: 'clamp(0.6rem, 1.4vw, 0.7rem)',
            color: tema.textoSup,
            opacity: 0.6,
            margin: '0.4rem 0 0',
          }}>
            {graduado.colegio.nombre}
          </p>
        </div>

        {/* Filete */}
        <div style={{
          transform: abierta ? 'translateZ(10px) scaleX(1)' : 'translateZ(0) scaleX(0)',
          transition: 'transform 600ms 450ms ease',
          width: '3.5rem', height: '1px',
          background: `linear-gradient(90deg, transparent, ${tema.acento}, transparent)`,
        }} />

        {/* Capa emergente: frase */}
        <div style={{
          transform: abierta ? 'translateZ(14px)' : 'translateZ(0)',
          transition: 'transform 700ms 460ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          textAlign: 'center',
          padding: '0 0.5rem',
        }}>
          <p style={{
            fontFamily: 'var(--font-display, Georgia, serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.75rem, 1.8vw, 0.95rem)',
            color: tema.textoSup,
            opacity: 0.75,
            margin: 0,
            lineHeight: 1.5,
          }}>
            «Un capítulo termina,<br />otro comienza»
          </p>
        </div>

        {/* Ornamento ASCII lateral */}
        <div style={{
          position: 'absolute', right: '0.5rem', top: '50%',
          transform: 'translateY(-50%)',
          opacity: abierta ? 1 : 0,
          transition: 'opacity 500ms 600ms',
        }}>
          <AsciiOrnament tipo="lateral" color={tema.acento} opacidad={0.3} escala={0.9} />
        </div>

        {/* Decoración: estrellas */}
        {[
          { top: '10%', left: '8%', size: '0.8rem', delay: '500ms' },
          { top: '15%', right: '10%', size: '0.6rem', delay: '600ms' },
          { bottom: '12%', left: '10%', size: '0.6rem', delay: '700ms' },
          { bottom: '8%', right: '8%', size: '0.9rem', delay: '550ms' },
        ].map((s, i) => (
          <span key={i} aria-hidden style={{
            position: 'absolute', ...s,
            fontSize: s.size,
            opacity: abierta ? 0.5 : 0,
            transition: `opacity 400ms ${s.delay}`,
            pointerEvents: 'none',
          }}>✦</span>
        ))}
      </div>

      {/* ── Página derecha ── */}
      <div style={{
        background: `linear-gradient(175deg, #faf8f0 0%, ${tema.superficie} 100%)`,
        padding: 'clamp(1rem, 2.5vw, 1.75rem)',
        display: 'flex', flexDirection: 'column',
        gap: '1rem',
        overflowY: 'auto',
        position: 'relative',
      }}>

        {/* Mensaje principal */}
        <div style={{
          transform: abierta ? 'translateZ(16px)' : 'translateZ(0)',
          transition: 'transform 700ms 350ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
          <p style={{
            fontFamily: 'var(--font-sans, sans-serif)',
            fontSize: 'clamp(0.55rem, 1.2vw, 0.65rem)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: tema.acento,
            margin: '0 0 0.5rem',
          }}>
            Con mucha alegría
          </p>
          <p style={{
            fontFamily: 'var(--font-display, Georgia, serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.75rem, 1.7vw, 0.9rem)',
            color: tema.textoSup,
            opacity: 0.8,
            margin: 0,
            lineHeight: 1.6,
          }}>
            Después de tantos sueños, esfuerzos y momentos inolvidables, llegó el día de celebrar este gran logro.
            Me encantaría compartirlo contigo.
          </p>
        </div>

        {/* Filete */}
        <div style={{ height: '1px', background: `linear-gradient(90deg, ${tema.acento}44, transparent)` }} />

        {/* Detalles del evento */}
        <div style={{
          transform: abierta ? 'translateZ(12px)' : 'translateZ(0)',
          transition: 'transform 700ms 430ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          display: 'flex', flexDirection: 'column', gap: '0.6rem',
        }}>
          {[
            { icon: '🎓', label: 'Evento',    value: 'Ceremonia de Graduación' },
            { icon: '📅', label: 'Fecha',     value: graduado.evento.fechaLabel },
            { icon: '🕖', label: 'Hora',      value: graduado.evento.horaLabel },
            { icon: '📍', label: 'Lugar',     value: evento?.venue.nombre || 'Por confirmar' },
            { icon: '🗺️', label: 'Dirección', value: evento?.venue.ciudad || '' },
          ].map(({ icon, label, value }) => (
            <div key={label} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '0.8rem', flexShrink: 0, marginTop: '0.05rem' }}>{icon}</span>
              <div>
                <span style={{
                  display: 'block',
                  fontFamily: 'var(--font-sans, sans-serif)',
                  fontSize: 'clamp(0.5rem, 1.1vw, 0.6rem)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: tema.acento,
                  opacity: 0.8,
                }}>
                  {label}
                </span>
                <span style={{
                  fontFamily: 'var(--font-display, Georgia, serif)',
                  fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)',
                  color: tema.textoSup,
                }}>
                  {value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Filete */}
        <div style={{ height: '1px', background: `linear-gradient(90deg, ${tema.acento}44, transparent)` }} />

        {/* Cuenta regresiva */}
        <div style={{
          transform: abierta ? 'translateZ(18px)' : 'translateZ(0)',
          transition: 'transform 700ms 500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
          <p style={{
            fontFamily: 'var(--font-sans, sans-serif)',
            fontSize: 'clamp(0.5rem, 1.1vw, 0.6rem)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: tema.acento,
            margin: '0 0 0.5rem',
            opacity: 0.8,
          }}>
            Faltan
          </p>
          <Countdown
            targetISO={graduado.evento.fechaISO}
            acento={tema.acento}
            superficie={tema.textoSup}
          />
        </div>

        {/* Botones */}
        <div style={{
          transform: abierta ? 'translateZ(22px)' : 'translateZ(0)',
          transition: 'transform 700ms 580ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto',
        }}>
          {/* Ubicación */}
          <a
            href={evento?.venue.mapsUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
              padding: '0.5rem 1rem',
              border: `1px solid ${tema.acento}66`,
              borderRadius: '999px',
              color: tema.acento,
              textDecoration: 'none',
              fontFamily: 'var(--font-sans, sans-serif)',
              fontSize: 'clamp(0.55rem, 1.2vw, 0.65rem)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              transition: 'background 300ms, border-color 300ms',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${tema.acento}18` }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
          >
            🗺️ Ver ubicación
          </a>

          {/* Confirmar asistencia */}
          <a
            href={`https://wa.me/${graduado.rsvp.whatsapp}?text=${encodeURIComponent(
              graduado.rsvp.plantillaMensaje
                .replace('{graduado}', graduado.nombreCompleto)
                .replace('{nombre}', 'Tu nombre')
                .replace('{acompanantes}', '1')
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
              padding: '0.6rem 1rem',
              background: tema.acento,
              borderRadius: '999px',
              color: tema.fondo,
              textDecoration: 'none',
              fontFamily: 'var(--font-sans, sans-serif)',
              fontSize: 'clamp(0.55rem, 1.2vw, 0.65rem)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 600,
              boxShadow: `0 4px 16px ${tema.acento}44`,
              transition: 'transform 200ms, box-shadow 200ms',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
          >
            💬 Confirmar asistencia
          </a>
        </div>

        {/* Botón de cerrar */}
        <button
          onClick={onCerrar}
          aria-label="Cerrar tarjeta"
          style={{
            position: 'absolute', top: '0.75rem', right: '0.75rem',
            background: 'none', border: `1px solid ${tema.acento}44`,
            borderRadius: '50%',
            width: '1.75rem', height: '1.75rem',
            cursor: 'pointer',
            color: tema.acento,
            fontSize: '0.75rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: abierta ? 0.6 : 0,
            transition: 'opacity 400ms 700ms',
          }}
        >
          ✕
        </button>

        {/* ASCII ornamento superior derecho */}
        <div style={{
          position: 'absolute', top: '0.5rem', right: '2.5rem',
          opacity: abierta ? 0.3 : 0,
          transition: 'opacity 500ms 650ms',
          pointerEvents: 'none',
        }}>
          <AsciiOrnament tipo="estrella" color={tema.acento} opacidad={1} escala={0.9} />
        </div>
      </div>
    </div>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function ElSobre({ graduado, tema }: DisenoProps) {
  const [abierta, setAbierta] = useState(false)
  const [destello, setDestello] = useState(false)

  const t = {
    fondo:    tema.fondoProfundo,
    superficie: tema.superficie,
    acento:   tema.acento,
    textoP:   tema.textoPrimario,
    textoS:   tema.textoSecundario,
    textoSup: tema.textoSobreSuperficie,
  }

  const abrir = useCallback(() => {
    setDestello(true)
    setTimeout(() => setDestello(false), 700)
    setTimeout(() => setAbierta(true), 150)
  }, [])

  const cerrar = useCallback(() => {
    setAbierta(false)
  }, [])

  // Dimensiones adaptadas al viewport
  const [dims, setDims] = useState({ w: 820, h: 520 })

  useEffect(() => {
    function update() {
      const vw = window.innerWidth
      const vh = window.innerHeight
      if (vw < 480) {
        // Móvil: tarjeta casi fullscreen, apaisada
        setDims({ w: Math.min(vw - 32, 400), h: Math.min(vh - 120, 580) })
      } else if (vw < 768) {
        setDims({ w: Math.min(vw - 48, 560), h: Math.min(vh - 120, 420) })
      } else {
        setDims({ w: Math.min(vw - 80, 860), h: Math.min(vh - 100, 540) })
      }
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <>
      {/* Keyframes inyectados */}
      <style>{`
        @keyframes destello {
          0%   { opacity: 0; transform: scale(0.4); }
          40%  { opacity: 1; transform: scale(1.1); }
          100% { opacity: 0; transform: scale(2.2); }
        }
        @keyframes flotar {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(5px); }
        }
        :root {
          --iv-fondo:      ${t.fondo};
          --iv-superficie: ${t.superficie};
          --iv-acento:     ${t.acento};
          --iv-texto-p:    ${t.textoP};
          --iv-texto-s:    ${t.textoS};
          --iv-texto-sup:  ${t.textoSup};
        }
      `}</style>

      {/* Escena exterior */}
      <div style={{
        minHeight: '100vh',
        background: `radial-gradient(ellipse 100% 80% at 50% 0%, ${t.fondo}ee, #050505 100%)`,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
        fontFamily: 'var(--font-sans, sans-serif)',
        position: 'relative',
        overflow: 'hidden',
      }}>

        {/* Fondo: partículas ASCII decorativas */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          overflow: 'hidden', opacity: 0.07,
          fontFamily: 'monospace', fontSize: '0.6rem',
          color: t.acento, letterSpacing: '0.3em',
          display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start',
          lineHeight: 2,
        }}>
          {'✦ · ✦ · ✦ · ✦ · ✦ · ✦ · ✦ · '.repeat(200)}
        </div>

        {/* Encabezado */}
        <p style={{
          fontFamily: 'var(--font-sans, sans-serif)',
          fontSize: 'clamp(0.55rem, 1.4vw, 0.65rem)',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: t.acento,
          opacity: 0.7,
          margin: '0 0 1.5rem',
        }}>
          Invitación de Graduación
        </p>

        {/* Contenedor perspectiva */}
        <div style={{
          perspective: '1200px',
          perspectiveOrigin: '50% 45%',
          width: dims.w,
          height: dims.h,
          position: 'relative',
        }}>
          <div style={{
            width: '100%', height: '100%',
            position: 'relative',
            transformStyle: 'preserve-3d',
          }}>
            {/* Interior (detrás de la portada) */}
            <Interior
              abierta={abierta}
              graduado={graduado}
              tema={t}
              onCerrar={cerrar}
            />
            {/* Portada (encima, se abre) */}
            <Portada
              abierta={abierta}
              onAbrir={abrir}
              tema={t}
            />
          </div>
        </div>

        {/* Pie */}
        <p style={{
          marginTop: '1.5rem',
          fontFamily: 'var(--font-sans, sans-serif)',
          fontSize: 'clamp(0.5rem, 1.2vw, 0.6rem)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: t.superficie,
          opacity: 0.3,
        }}>
          {!abierta ? 'Haz clic en la tarjeta para abrirla' : 'Haz clic en ✕ para cerrar'}
        </p>
      </div>

      {/* Destello */}
      <Destello visible={destello} acento={t.acento} />
    </>
  )
}
