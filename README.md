# Invitaciones Virtuales de Graduación

Plataforma web para crear invitaciones digitales personalizadas para graduaciones. Cada graduado tiene su propia invitación con diseño único, cupos configurables para invitados y confirmación de asistencia por WhatsApp.

## Estado actual

**Fase 1 — Demostración visual**  
Tres propuestas de diseño con datos ficticios. Sin base de datos.

## Las tres propuestas de diseño

| Diseño | Concepto | Experiencia |
|---|---|---|
| **El Sobre** | Objeto 3D interactivo | Sobre cerrado que se abre en 3D al tocarlo. La invitación completa vive dentro de la tarjeta interior. |
| **Las Escenas** | Narrativa cinematográfica | Pantallas fullscreen con scroll snap. Cada escena comunica una sola idea con su propia composición y transición. |
| **El Editorial** | Composición tipográfica | Grid asimétrico visible. Tipografía como elemento gráfico. Scroll continuo con bloques que entran por viewport. |

Los colores son personalizables en los tres diseños sin afectar su estructura.

## Stack tecnológico

- **Framework:** Next.js 15 con TypeScript
- **Estilos:** Tailwind CSS v4
- **Animaciones:** Framer Motion + CSS 3D transforms
- **Base de datos:** Supabase / PostgreSQL (fase 2)
- **Deploy:** Vercel + Supabase Cloud

## Requisitos previos

- Node.js 20 o superior
- npm 10 o superior

## Instalación local

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd invitaciones_VIRTUALES

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores:

```bash
cp .env.example .env.local
```

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase (fase 2) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública de Supabase (fase 2) |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave privada de Supabase (fase 2) |

Durante la fase 1 estas variables no son necesarias.

## Estructura del proyecto

```
src/
├── types/index.ts          ← Contrato de datos (compartido por diseños y BD)
├── data/graduado-demo.ts   ← Datos ficticios para la demo visual
├── lib/
│   ├── data.ts             ← Adaptador (mock hoy, Supabase en fase 2)
│   └── tema.ts             ← Variables CSS de color + enlace WhatsApp
├── components/
│   ├── designs/
│   │   ├── ElSobre/        ← Diseño 1: objeto 3D
│   │   ├── LasEscenas/     ← Diseño 2: scroll snap cinematográfico
│   │   └── ElEditorial/    ← Diseño 3: grid tipográfico
│   └── ui/                 ← Componentes compartidos
├── app/
│   ├── inv/[slug]/         ← Invitación pública de cada graduado
│   ├── dashboard/          ← Panel del graduado (fase 2)
│   └── api/                ← Endpoints REST (fase 2)
supabase/migrations/        ← Esquema de base de datos (fase 2)
docs/                       ← Documentación y decisiones de arquitectura
```

## Cómo funciona la personalización de colores

Cada graduado define un tema con 5 roles de color:

```ts
{
  fondoProfundo: '#071638',   // superficies principales
  superficie:    '#F4F0DF',   // tarjetas, overlays
  acento:        '#C69A43',   // botones, ornamentos
  textoPrimario: '#F4F0DF',   // títulos sobre fondo
  textoSecundario: '#C69A43', // párrafos, etiquetas
  textoSobreSuperficie: '#071638'
}
```

Estos valores se inyectan como variables CSS (`--iv-fondo`, `--iv-acento`, etc.) en cada invitación. Los tres diseños los usan sin colores literales.

## Fases del proyecto

| Fase | Estado | Contenido |
|---|---|---|
| 1 — Demo visual | 🔄 En desarrollo | Tres propuestas con datos ficticios |
| 2 — Plataforma | ⬜ Pendiente | Supabase, panel, cupos, RSVP WhatsApp |
| 3 — Deploy | ⬜ Pendiente | Vercel + dominio personalizado |

## Documentación

- [`docs/arquitectura.md`](./docs/arquitectura.md) — Decisiones de arquitectura
- [`docs/decisiones/`](./docs/decisiones/) — ADRs (Architecture Decision Records)

## Licencia

MIT
