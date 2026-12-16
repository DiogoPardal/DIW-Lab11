import Link from 'next/link'
import MagiaDoJSX from '@/components/MagiaDoJSX/MagiaDoJSX'
import Like from '@/components/Like/Like'

export default function Page() {
  return (
    <section>
      <h2>Interfaces modernas com React e Next.js</h2>
      <p>Explora os exercícios de Desenvolvimento de Interfaces Web e a loja da DEISI.</p>
      <MagiaDoJSX />
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Link className="botao" href="/produtos">Visitar a loja</Link>
        <Link className="underline" href="/contador">Contador</Link>
        <Like title="Início" />
      </div>
    </section>
  )
}
