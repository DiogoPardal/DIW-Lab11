import { useRef, useState } from 'react'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import { apiLoja, preco } from '@/data/loja'
import type { BuyResponse, ItemCarrinho, Product } from '@/models/interfaces'

interface Props {
  cart: ItemCarrinho[]
  alterarQuantidade: (produto: Product, diferenca: number) => void
  atualizarCarrinho: (produtos: ItemCarrinho[]) => void
}

export default function Carrinho({ cart, alterarQuantidade, atualizarCarrinho }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [estudante, setEstudante] = useState(false)
  const [cupao, setCupao] = useState('')
  const [nome, setNome] = useState('')
  const [resultado, setResultado] = useState<BuyResponse | null>(null)
  const [erro, setErro] = useState('')
  const [aComprar, setAComprar] = useState(false)

  const unidades = cart.reduce((soma, item) => soma + item.quantidade, 0)
  const total = cart.reduce((soma, item) => soma + Number(item.price) * item.quantidade, 0)

  function ajustar(item: ItemCarrinho, diferenca: number) {
    setErro('')
    alterarQuantidade(item, diferenca)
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

    // A API espera um ID por unidade, por exemplo [1, 1, 3].
    const ids: number[] = []
    for (const item of cart) {
      for (let i = 0; i < item.quantidade; i++) {
        ids.push(item.id)
      }
    }

    const pedido = {
      products: ids,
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
        Carrinho ({unidades})
      </button>
      <dialog ref={dialogo} className="carrinho" aria-labelledby="titulo-carrinho"
        onCancel={cancelar}>
        <h2 id="titulo-carrinho">Carrinho</h2>

        {cart.length === 0 && !resultado && <p>O teu carrinho está vazio.</p>}
        {cart.length > 0 && (
          <div className="grid gap-4" inert={aComprar}>
            {cart.map(item => (
              <ProdutoCard key={item.id} produto={item} quantidade={item.quantidade}
                onAdicionar={() => ajustar(item, 1)}
                onDiminuir={() => ajustar(item, -1)}
                onRemover={() => ajustar(item, -item.quantidade)} />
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
