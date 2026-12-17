# Arquitectura del Proyecto

## Decisiones tomadas

| Decisión | Elección | Motivo |
|---|---|---|
| Framework | Next.js 15 + TypeScript | Una base de código, rutas API incluidas, deploy trivial en Vercel |
| Base de datos | Supabase (PostgreSQL) — fase 2 | Auth, storage, API y realtime sin servidores extra |
| Estilos | Tailwind CSS v4 | Utilidades rápidas, fácil de tematizar por diseño |
| Animaciones | Framer Motion + CSS 3D transforms | Framer para transiciones, CSS puro para el sobre 3D |
| Deploy | Vercel + Supabase Cloud | Free tier cubre un proyecto en producción |
| Estrategia de datos | Híbrida (Opción C) | Componentes desacoplados de la fuente de datos |

## Principio central

Los componentes de diseño reciben `GraduadoData` como props.
No saben si los datos vienen de un archivo o de Supabase.
El adaptador en `src/lib/data.ts` es el único punto de cambio.

```
src/data/graduado-demo.ts   ←─── hoy (mock)
src/lib/data.ts             ←─── adaptador (único punto de cambio)
src/components/designs/*    ←─── nunca cambian al conectar BD
```

## Las tres propuestas de diseño

| Diseño | Concepto | Experiencia |
|---|---|---|
| **ElSobre** | Tarjeta pop-up tridimensional | Tarjeta cerrada que se abre como libro (rotateY). Interior con capas emergentes (translateZ). ASCII Art decorativo en el espacio 3D. Fotos y logotipos como PNG sobre las superficies. Todo el contenido vive dentro de la tarjeta. |
| **LasEscenas** | Narrativa cinematográfica | Pantallas fullscreen con scroll snap. Cada escena tiene su propia composición y transición. |
| **ElEditorial** | Composición tipográfica | Grid asimétrico visible. Tipografía como elemento gráfico principal. Scroll continuo con bloques que entran por viewport. |

Los colores son independientes: cualquier `TemaColor` funciona en los tres diseños sin alterar su estructura.

## Sistema de colores

Los colores son independientes del diseño. Cada graduado define un `TemaColor`
con 6 roles semánticos. El helper `src/lib/tema.ts` los convierte en variables
CSS (`--iv-fondo`, `--iv-acento`, etc.) que cada diseño usa internamente.

**Fuente de referencia:** `graduado.tema` es autoritativa. `DisenoProps.tema`
es un alias conveniente que apunta al mismo objeto. Ver nota en `src/types/index.ts`.

**Limitación conocida:** las variantes de opacidad (`--iv-acento-20`, etc.)
solo funcionan con colores hexadecimales de 6 dígitos. Ver nota en `src/lib/tema.ts`.

## Estructura de carpetas

```
src/
├── types/index.ts          ← contrato de datos compartido
├── data/graduado-demo.ts   ← datos ficticios (fase 1)
├── lib/
│   ├── data.ts             ← adaptador (mock → Supabase)
│   └── tema.ts             ← CSS variables + helper WhatsApp
├── components/
│   ├── designs/
│   │   ├── ElSobre/        ← objeto 3D interactivo
│   │   ├── LasEscenas/     ← scroll snap cinematográfico
│   │   └── ElEditorial/    ← grid tipográfico asimétrico
│   └── ui/                 ← componentes compartidos
├── app/
│   ├── inv/[slug]/         ← invitación pública
│   ├── dashboard/          ← panel del graduado (fase 2)
│   └── api/                ← endpoints (fase 2)
supabase/migrations/        ← esquema BD (fase 2)
docs/                       ← documentación del proyecto
```

## Fases

| Fase | Contenido |
|---|---|
| **1 — Demo visual** | Tres propuestas con datos ficticios. Sin BD. |
| **2 — Plataforma** | Supabase, panel del graduado, cupos, RSVP WhatsApp. |
| **3 — Deploy** | Vercel + Supabase Cloud, dominio personalizado. |
