/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ADAPTADOR DE DATOS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Único punto donde los componentes obtienen datos.
 *  Hoy devuelve datos ficticios. Cuando se conecte Supabase, solo se edita
 *  este archivo: los componentes no cambian.
 *
 *  Patrón:
 *    AHORA:   getGraduadoBySlug(slug) → datos de graduado-demo.ts
 *    DESPUÉS: getGraduadoBySlug(slug) → SELECT desde Supabase
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { GraduadoData } from '../types'
import { graduadoDemo } from '../data/graduado-demo'

// ─── MODO ACTUAL: DATOS FICTICIOS ─────────────────────────────────────────────
// Cambia USE_MOCK a false cuando Supabase esté configurado.

const USE_MOCK = true

// ─── API PÚBLICA DEL ADAPTADOR ────────────────────────────────────────────────

/**
 * Obtiene los datos de un graduado por su slug único.
 * Retorna null si no existe (para mostrar 404).
 */
export async function getGraduadoBySlug(slug: string): Promise<GraduadoData | null> {
  if (USE_MOCK) {
    // Durante la demo, cualquier slug devuelve el graduado de prueba.
    // Esto permite trabajar sin URL real.
    return graduadoDemo
  }

  // TODO: Supabase
  // const { data, error } = await supabase
  //   .from('graduado')
  //   .select(`*, invitacion(*), foto(*), timeline_entry(*), invitado(count)`)
  //   .eq('slug', slug)
  //   .single()
  // if (error || !data) return null
  // return adaptarGraduado(data)

  return null
}

/**
 * Lista todos los slugs activos (para generación estática de rutas).
 */
export async function listarSlugsGraduados(): Promise<string[]> {
  if (USE_MOCK) {
    return ['sofia-mendoza-2026']
  }

  // TODO: Supabase
  // const { data } = await supabase.from('graduado').select('slug').eq('activo', true)
  // return data?.map(r => r.slug) ?? []

  return []
}
