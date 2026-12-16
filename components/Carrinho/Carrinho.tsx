import { useRef, useState } from 'react'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import { apiLoja, preco } from '@/data/loja'
import type { BuyResponse, Product } from '@/models/interfaces'

interface Props {
  cart: Product[]
  atualizarCarrinho: (produtos: Product[]) => void
}

export default function Carrinho({ cart, atualizarCarrinho }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [estudante, setEstudante] = useState(false)
  const [cupao, setCupao] = useState('')
  const [nome, setNome] = useState('')
  const [resultado, setResultado] = useState<BuyResponse | null>(null)
  const [erro, setErro] = useState('')
  const [aComprar, setAComprar] = useState(false)

  // Os preços chegam da API como texto.
  const total = cart.reduce((soma, produto) => soma + Number(produto.price), 0)

  function remover(indice: number) {
    // O mesmo produto pode estar no carrinho mais do que uma vez.
    atualizarCarrinho(cart.filter((produto, i) => i !== indice))
    setErro('')
  }

  function cancelar(evento: React.SyntheticEvent) {
    // Impede que se altere o carrinho durante o pedido.
    if (aComprar) evento.preventDefault()
  }

  function abrir() {
    setErro('')
    if (cart.length > 0) setResultado(null)
    dialogo.current?.showModal()
  }

  async function comprar() {
    if (aComprar || cart.length === 0) return
    setAComprar(true)
    setErro('')

    const pedido = {
      products: cart.map(produto => produto.id),
      student: estudante,
      coupon: cupao.trim(),
      name: nome.trim()
    }

    try {
      const resposta = await fetch(apiLoja + '/buy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedido),
        signal: AbortSignal.timeout(15000)
      })
      const dados = await resposta.json()
      if (!resposta.ok || dados.error || !dados.reference || dados.totalCost == null) {
        setErro(dados.error || 'Não foi possível concluir a compra.')
        return
      }

      // Só esvaziamos o carrinho depois da confirmação da API.
      setResultado(dados)
      atualizarCarrinho([])
      setCupao('')
      setNome('')
      setEstudante(false)
    } catch {
      setErro('Não foi possível contactar a loja. Tenta novamente.')
    } finally {
      setAComprar(false)
    }
  }

  return (
    <>
      <button className="botao" onClick={abrir} aria-haspopup="dialog">
        Carrinho ({cart.length})
      </button>
      <dialog ref={dialogo} className="carrinho" aria-labelledby="titulo-carrinho"
        onCancel={cancelar}>
        <h2 id="titulo-carrinho">Carrinho</h2>

        {cart.length === 0 && !resultado && <p>O teu carrinho está vazio.</p>}
        {cart.length > 0 && (
          <div className="grid gap-4" inert={aComprar}>
            {cart.map((produto, indice) => (
              <ProdutoCard key={indice} produto={produto} onRemover={() => remover(indice)} />
            ))}
            <p className="flex justify-between text-lg">Total sem descontos <strong>{preco(total)}</strong></p>
            <label>
              Nome (opcional)
              <input value={nome} onChange={evento => setNome(evento.target.value)} />
            </label>
            <label>
              Cupão de desconto
              <input value={cupao} onChange={evento => setCupao(evento.target.value)} />
            </label>
            <label>
              <input type="checkbox" checked={estudante} onChange={evento => setEstudante(evento.target.checked)} />
              {' '}Sou estudante DEISI
            </label>
          </div>
        )}

        {erro && <p role="alert" className="text-red-800">{erro}</p>}
        {resultado && (
          <div role="status" className="rounded-lg bg-green-100 p-4">
            <strong>{resultado.message}</strong>
            <p>Total: {preco(resultado.totalCost)}</p>
            <p>Referência: {resultado.reference}</p>
          </div>
        )}
        <div className="acoes">
          <button className="botao claro" disabled={aComprar} onClick={() => dialogo.current?.close()}>Fechar</button>
          {cart.length > 0 && (
            <button className="botao" disabled={aComprar} onClick={comprar}>
              {aComprar ? 'A processar...' : 'Comprar'}
            </button>
          )}
        </div>
      </dialog>
    </>
  )
}
