'use client'

import { useEffect, useRef, useState } from 'react'
import useSWR from 'swr'
import Carrinho from '@/components/Carrinho/Carrinho'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'
import { apiLoja, fetcher } from '@/data/loja'
import type { Product } from '@/models/interfaces'

export default function ProdutosPage() {
  const { data: products, error, isLoading, mutate } = useSWR<Product[]>(apiLoja + '/products', fetcher)
  const [search, setSearch] = useState('')
  const [ordem, setOrdem] = useState('original')
  const [filteredData, setFilteredData] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [selecionado, setSelecionado] = useState<Product | null>(null)
  const detalhe = useRef<HTMLDialogElement>(null)

  // O filter cria uma lista nova. O sort não altera os dados do SWR.
  useEffect(function () {
    if (!products) return

    const pesquisa = search.trim().toLowerCase()
    const lista = products.filter(function (produto) {
      return produto.title.toLowerCase().includes(pesquisa)
    })

    if (ordem === 'nome-asc') lista.sort((a, b) => a.title.localeCompare(b.title, 'pt'))
    if (ordem === 'nome-desc') lista.sort((a, b) => b.title.localeCompare(a.title, 'pt'))
    if (ordem === 'preco-asc') lista.sort((a, b) => Number(a.price) - Number(b.price))
    if (ordem === 'preco-desc') lista.sort((a, b) => Number(b.price) - Number(a.price))

    // O Lab 11 pede que o efeito atualize o estado filteredData.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredData(lista)
  }, [products, search, ordem])

  // O localStorage só está disponível no navegador.
  useEffect(function () {
    try {
      const guardado = JSON.parse(localStorage.getItem('deisi-cart') || '[]')
      if (Array.isArray(guardado)) {
        const validos = guardado.filter(function (p) {
          return p && Number.isInteger(p.id) && typeof p.title === 'string'
            && typeof p.price === 'string' && Number.isFinite(Number(p.price))
            && (!p.image || (typeof p.image === 'string' && p.image.startsWith('/media/')))
        })
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCart(validos)
      }
    } catch {
      // Se o conteúdo estiver danificado, usamos o carrinho vazio.
    }
  }, [])

  function atualizarCarrinho(produtos: Product[]) {
    setCart(produtos)
    try {
      localStorage.setItem('deisi-cart', JSON.stringify(produtos))
    } catch {
      // O carrinho continua a funcionar em memória se o navegador bloquear a gravação.
    }
  }

  function adicionar(produto: Product) {
    atualizarCarrinho([...cart, produto])
    detalhe.current?.close()
  }

  function mostrarDetalhe(produto: Product) {
    setSelecionado(produto)
    detalhe.current?.showModal()
  }

  return (
    <section className="loja">
      <div className="cabecalho-loja">
        <h2>Produtos <span className="contagem">{products && `(${filteredData.length})`}</span></h2>
        <Carrinho cart={cart} atualizarCarrinho={atualizarCarrinho} />
      </div>

      <div className="filtros">
        <label>
          Pesquisar
          <input type="search" placeholder="Procurar por nome..." value={search}
            onChange={evento => setSearch(evento.target.value)} />
        </label>
        <label>
          Ordenar por
          <select value={ordem} onChange={evento => setOrdem(evento.target.value)}>
            <option value="original">Ordem original</option>
            <option value="nome-asc">Nome de A a Z</option>
            <option value="nome-desc">Nome de Z a A</option>
            <option value="preco-asc">Preço crescente</option>
            <option value="preco-desc">Preço decrescente</option>
          </select>
        </label>
      </div>

      {isLoading && <p role="status">A carregar os produtos...</p>}
      {error && (
        <p role="alert">
          Não foi possível carregar os produtos.{' '}
          <button className="underline" onClick={() => mutate()}>Tentar novamente</button>
        </p>
      )}
      {products && filteredData.length === 0 && <p>Não encontrámos produtos para esta pesquisa.</p>}

      <div className="grelha">
        {filteredData.map(produto => (
          <ProdutoCard key={produto.id} produto={produto}
            onDetalhes={() => mostrarDetalhe(produto)}
            onAdicionar={() => adicionar(produto)} />
        ))}
      </div>

      <dialog ref={detalhe} aria-label="Detalhes do produto">
        {selecionado && (
          <>
            <ProdutoDetalhe produto={selecionado} />
            <div className="acoes">
              <button className="botao claro" onClick={() => detalhe.current?.close()}>Fechar</button>
              <button className="botao" onClick={() => adicionar(selecionado)}>Adicionar ao carrinho</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
