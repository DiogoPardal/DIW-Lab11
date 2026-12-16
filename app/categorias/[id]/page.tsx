import Link from 'next/link'
import { obterCategorias, obterProdutos } from '@/data/loja'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'

export default async function CategoriaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^\d+$/.test(id)) return <p>Categoria não encontrada.</p>

  const dados = await Promise.all([obterCategorias(), obterProdutos(Number(id))]).catch(() => null)
  if (!dados) return <p>Não foi possível carregar a categoria.</p>
  const [categorias, produtos] = dados
  const categoria = categorias.find(item => item.id === Number(id))
  if (!categoria) return <p>Categoria não encontrada.</p>

  return (
    <section>
      <Link href="/categorias" className="underline">Voltar às categorias</Link>
      <h2>{categoria.name}</h2>
      {produtos.length === 0 && <p>Sem produtos nesta categoria.</p>}
      <div className="grelha">
        {produtos.map(produto => <ProdutoCard key={produto.id} produto={produto} />)}
      </div>
    </section>
  )
}
