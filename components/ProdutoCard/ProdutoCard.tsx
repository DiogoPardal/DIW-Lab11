import Image from 'next/image'
import Link from 'next/link'
import { apiLoja, preco } from '@/data/loja'
import type { Product } from '@/models/interfaces'

interface Props {
  produto: Product
  onAbrirProduto?: () => void
  onAdicionar?: () => void
  quantidade?: number
  onDiminuir?: () => void
  onRemover?: () => void
}

export default function ProdutoCard({ produto, onAbrirProduto, onAdicionar, quantidade, onDiminuir, onRemover }: Props) {
  return (
    <article className="produto-card">
      <div className="imagem">
        {produto.image
          ? <Image src={apiLoja + produto.image} alt={produto.title} width={350} height={350} />
          : 'Sem imagem'}
      </div>
      <div className="conteudo">
        <span className="categoria">{produto.category}</span>
        <h3>{produto.title}</h3>
        <strong>
          {quantidade && quantidade > 1 && <span>{quantidade} × {preco(produto.price)} = </span>}
          {preco(Number(produto.price) * (quantidade ?? 1))}
        </strong>
        <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
          <Link className="info underline" href={'/produtos/' + produto.id}
            onNavigate={onAbrirProduto} aria-label={'+ info sobre ' + produto.title}>+ info</Link>
          {onRemover && <button className="underline" onClick={onRemover}>Remover</button>}
          {onAdicionar && !quantidade && <button className="botao" onClick={onAdicionar}>Adicionar +</button>}
        </div>
        {quantidade && (
          <div className="quantidade">
            <button onClick={onDiminuir} aria-label={'Diminuir quantidade de ' + produto.title}>−</button>
            <output aria-label="Quantidade">{quantidade}</output>
            <button onClick={onAdicionar} aria-label={'Aumentar quantidade de ' + produto.title}>+</button>
          </div>
        )}
      </div>
    </article>
  )
}
