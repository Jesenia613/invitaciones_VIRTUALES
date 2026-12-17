'use client'
import { useEffect, useState } from 'react'

interface CountdownProps {
  targetISO: string
  acento: string
  superficie: string
}

interface TimeLeft {
  dias: number
  horas: number
  minutos: number
  segundos: number
}

function calcular(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    dias:     Math.floor(diff / 86400000),
    horas:    Math.floor((diff % 86400000) / 3600000),
    minutos:  Math.floor((diff % 3600000)  / 60000),
    segundos: Math.floor((diff % 60000)    / 1000),
  }
}

export default function Countdown({ targetISO, acento, superficie }: CountdownProps) {
  const target = new Date(targetISO)
  const [t, setT] = useState<TimeLeft>(calcular(target))

  useEffect(() => {
    const id = setInterval(() => setT(calcular(target)), 1000)
    return () => clearInterval(id)
  }, [targetISO])

  const unidades = [
    { v: t.dias,     l: 'días' },
    { v: t.horas,    l: 'horas' },
    { v: t.minutos,  l: 'min' },
    { v: t.segundos, l: 'seg' },
  ]

  return (
    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
      {unidades.map(({ v, l }) => (
        <div key={l} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          minWidth: '3.5rem',
          background: `${acento}18`,
          border: `1px solid ${acento}44`,
          borderRadius: '0.5rem',
          padding: '0.5rem 0.6rem',
        }}>
          <span style={{ fontFamily: 'Georgia, serif', fontSize: '1.6rem', lineHeight: 1, color: acento, fontWeight: 300 }}>
            {String(v).padStart(2, '0')}
          </span>
          <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: superficie, opacity: 0.6, marginTop: '0.2rem' }}>
            {l}
          </span>
        </div>
      ))}
    </div>
  )
}
