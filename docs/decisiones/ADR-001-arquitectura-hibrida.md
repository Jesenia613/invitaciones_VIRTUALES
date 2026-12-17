# ADR-001: Arquitectura híbrida (datos ficticios → Supabase)

**Fecha:** 2026-12-17  
**Estado:** Aceptado

## Contexto

El proyecto tiene dos fases con necesidades distintas:
- Fase 1: demostración visual de tres propuestas de diseño.
- Fase 2: plataforma completa con múltiples graduados, cupos e invitados.

## Decisión

Usar datos ficticios con el mismo contrato de tipos que usará Supabase.
Los componentes de diseño reciben `GraduadoData` como props y no saben
de dónde vienen los datos.

## Consecuencias

- Los componentes de diseño se construyen una sola vez.
- Conectar Supabase solo requiere editar `src/lib/data.ts`.
- Los tipos en `src/types/index.ts` son la fuente de verdad compartida.
