import Image from 'next/image'
import Link from 'next/link'
import { apiLoja, preco } from '@/data/loja'
import type { Product } from '@/models/interfaces'

interface Props {
  produto: Product
  onAdicionar?: () => void
  onRemover?: () => void
  onDetalhes?: () => void
}

export default function ProdutoCard({ produto, onAdicionar, onRemover, onDetalhes }: Props) {
  const caminho = '/produtos/' + produto.id
  const imagem = produto.image
    ? <Image src={apiLoja + produto.image} alt={produto.title} width={350} height={350} />
    : 'Sem imagem'

  return (
    <article className="produto-card">
      {onDetalhes ? (
        <button className="imagem" onClick={onDetalhes} aria-label={'Ver detalhes de ' + produto.title}>
          {imagem}
        </button>
      ) : (
        <Link className="imagem" href={caminho}>{imagem}</Link>
      )}
      <div className="conteudo">
        <span className="categoria">{produto.category}</span>
        <h3>{produto.title}</h3>
        <strong>{preco(produto.price)}</strong>
        <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
          <Link className="underline" href={caminho}>+ info</Link>
          {onAdicionar && <button className="botao" onClick={onAdicionar}>Adicionar +</button>}
          {onRemover && <button className="botao claro" onClick={onRemover}>Remover</button>}
        </div>
      </div>
    </article>
  )
}
