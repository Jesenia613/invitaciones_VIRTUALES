# ADR-002: Colores independientes del diseño

**Fecha:** 2026-12-17  
**Estado:** Aceptado

## Contexto

Las tres propuestas de diseño se diferencian por estructura, composición,
navegación y experiencia de usuario — no por colores.
Los graduados deben poder personalizar colores sin afectar la estructura.

## Decisión

Definir un tipo `TemaColor` con 5 roles semánticos (fondoProfundo, superficie,
acento, textoPrimario, textoSecundario, textoSobreSuperficie).

El helper `src/lib/tema.ts` convierte este tipo en variables CSS globales
(`--iv-fondo`, `--iv-acento`, etc.) inyectadas en el `<head>` de cada invitación.

Cada componente de diseño usa solo `var(--iv-*)`, nunca colores literales.

## Consecuencias

- El mismo diseño acepta cualquier combinación de colores sin rediseño.
- Cambiar el tema de un graduado solo requiere actualizar su fila en BD.
- Los tres diseños tienen identidades visuales distintas que se mantienen
  con cualquier paleta de colores.
