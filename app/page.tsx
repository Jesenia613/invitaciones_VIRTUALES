import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: '#0d0d0d', color: '#f4f0df', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', gap: '1.5rem' }}>
      <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', textAlign: 'center', color: '#c9a84c', margin: 0 }}>
        Invitaciones Virtuales de Graduación
      </h1>
      <p style={{ opacity: 0.6, margin: 0 }}>Propuestas de diseño</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center', marginTop: '1rem' }}>
        <Link href="/demo" style={{ padding: '0.75rem 2rem', border: '1px solid #c9a84c', borderRadius: '999px', color: '#c9a84c', textDecoration: 'none', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          El Sobre — Demo
        </Link>
      </div>
    </main>
  )
}
