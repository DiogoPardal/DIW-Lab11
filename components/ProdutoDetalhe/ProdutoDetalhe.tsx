import Image from 'next/image'
import { apiLoja, preco } from '@/data/loja'
import type { Product } from '@/models/interfaces'

export default function ProdutoDetalhe({ produto }: { produto: Product }) {
  return (
    <article className="mx-auto grid items-center overflow-hidden rounded-xl bg-white md:grid-cols-2">
      <div className="imagem">
        {produto.image
          ? <Image src={apiLoja + produto.image} width={560} height={560} alt={produto.title} />
          : 'Sem imagem'}
      </div>
      <div className="p-6 md:p-8">
        <span className="categoria">{produto.category}</span>
        <h2>{produto.title}</h2>
        <strong className="text-xl">{preco(produto.price)}</strong>
        <p>{produto.description}</p>
        <p className="border-t border-gray-200 pt-4 text-sm">
          ★ {produto.rating.rate} / 5 · {produto.rating.count} avaliações
        </p>
      </div>
    </article>
  )
}
