'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'
import { apiLoja, fetcher } from '@/data/loja'
import type { Product } from '@/models/interfaces'

export default function ProdutoPage() {
  const { id } = useParams<{ id: string }>()
  // Com a chave null o SWR não faz pedidos para IDs inválidos.
  const url = /^\d+$/.test(id) ? apiLoja + '/products/' + id : null
  const { data: produto, error, isLoading } = useSWR<Product>(url, fetcher)

  return (
    <section className="mx-auto max-w-4xl">
      <Link href="/produtos" className="mb-5 inline-block underline">← Voltar aos produtos</Link>
      {!url && <p>Produto não encontrado.</p>}
      {isLoading && <p role="status">A carregar produto...</p>}
      {error && <p role="alert">Não foi possível carregar o produto.</p>}
      {produto && <ProdutoDetalhe produto={produto} />}
    </section>
  )
}
