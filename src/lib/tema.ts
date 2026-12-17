/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HELPER DE TEMA
 * ─────────────────────────────────────────────────────────────────────────────
 *  Convierte un TemaColor en variables CSS inyectables en el <head>.
 *  Cada componente de diseño usa var(--iv-*) en lugar de colores fijos.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { TemaColor } from '../types'

/**
 * Genera el bloque <style> con las variables CSS del tema.
 * Se inyecta en el layout de la invitación pública.
 *
 * Uso en Next.js:
 *   <style dangerouslySetInnerHTML={{ __html: generarCSSVariables(tema) }} />
 */
export function generarCSSVariables(tema: TemaColor): string {
  // LIMITACIÓN: las variantes de opacidad (--iv-acento-20, etc.) se generan
  // concatenando un sufijo hexadecimal de 2 dígitos al valor de `acento`.
  // Esto solo funciona correctamente cuando `acento` es un color hexadecimal
  // de 6 dígitos (ej. "#C69A43"). Si se usa un valor rgb(), hsl() o hex de
  // 3 dígitos, el resultado no será un color válido.
  // Fase 2: agregar validación o usar una librería de manipulación de color.
  return `
    :root {
      --iv-fondo:          ${tema.fondoProfundo};
      --iv-superficie:     ${tema.superficie};
      --iv-acento:         ${tema.acento};
      --iv-texto-p:        ${tema.textoPrimario};
      --iv-texto-s:        ${tema.textoSecundario};
      --iv-texto-sup:      ${tema.textoSobreSuperficie};

      /* Variantes con opacidad (útiles para bordes y sombras) */
      /* ⚠️  Solo válidas si acento es un hex de 6 dígitos    */
      --iv-acento-20:      ${tema.acento}33;
      --iv-acento-40:      ${tema.acento}66;
      --iv-acento-60:      ${tema.acento}99;
      --iv-fondo-80:       ${tema.fondoProfundo}CC;
    }
  `.trim()
}

/**
 * Construye el enlace wa.me para confirmación de asistencia.
 *
 * @param whatsapp  Número en formato internacional sin "+" (ej. "59171000000")
 * @param plantilla Plantilla con tokens {graduado}, {nombre}, {acompanantes}
 * @param datos     Valores para reemplazar los tokens
 */
export function construirEnlaceWhatsApp(
  whatsapp: string,
  plantilla: string,
  datos: { graduado: string; nombre: string; acompanantes: number }
): string {
  const mensaje = plantilla
    .replace('{graduado}', datos.graduado)
    .replace('{nombre}', datos.nombre)
    .replace('{acompanantes}', String(datos.acompanantes))

  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`
}
