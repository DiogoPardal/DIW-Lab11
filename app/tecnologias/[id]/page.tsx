import Link from 'next/link'
import { notFound } from 'next/navigation'
import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard/TecnologiaDetailsCard'

export function generateStaticParams() {
  return tecnologias.map((_, index) => ({ id: String(index) }))
}

export default async function TecnologiaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^\d+$/.test(id)) notFound()

  const tecnologia = tecnologias[Number(id)]
  if (!tecnologia) notFound()

  return (
    <section>
      <Link href="/tecnologias" className="underline">Voltar às tecnologias</Link>
      <TecnologiaDetailsCard tecnologia={tecnologia} />
    </section>
  )
}
