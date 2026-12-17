import { notFound } from 'next/navigation'
import ElSobre from '@/src/components/designs/ElSobre'
import LasEscenas from '@/src/components/designs/LasEscenas'
import ElEditorial from '@/src/components/designs/ElEditorial'
import { getGraduadoBySlug, listarSlugsGraduados } from '@/src/lib/data'

export async function generateStaticParams() {
  const slugs = await listarSlugsGraduados()
  return slugs.map((slug: string) => ({ slug }))
}

export default async function InvitacionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const graduado = await getGraduadoBySlug(slug)
  if (!graduado) notFound()

  const props = { graduado, tema: graduado.tema }

  switch (graduado.diseno) {
    case 'el-sobre':     return <ElSobre {...props} />
    case 'las-escenas':  return <LasEscenas {...props} />
    case 'el-editorial': return <ElEditorial {...props} />
    default:             return <ElSobre {...props} />
  }
}
