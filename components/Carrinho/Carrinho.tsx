import { useRef, useState } from 'react'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import { apiLoja, calcularResumo, preco } from '@/data/loja'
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
  const resumo = calcularResumo(cart, estudante, cupao)

  function alterarCupao(valor: string) {
    setCupao(valor)
    setErro('')
  }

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

  // Se ficar aberto ao mudar de página, o diálogo bloqueia os cliques no detalhe.
  function fechar() {
    dialogo.current?.close()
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
                onAbrirProduto={fechar}
                onAdicionar={() => ajustar(item, 1)}
                onDiminuir={() => ajustar(item, -1)}
                onRemover={() => ajustar(item, -item.quantidade)} />
            ))}
            <label>
              Nome (opcional)
              <input value={nome} onChange={evento => setNome(evento.target.value)} />
            </label>
            <label>
              Cupão de desconto
              <input value={cupao} onChange={evento => alterarCupao(evento.target.value)} />
            </label>
            <label>
              <input type="checkbox" checked={estudante} onChange={evento => setEstudante(evento.target.checked)} />
              {' '}Sou estudante DEISI
            </label>

            <div className="grid gap-2 rounded-xl bg-white p-4 text-sm" aria-live="polite">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{preco(resumo.subtotal)}</span>
              </div>
              {estudante && (
                <div className="flex justify-between text-green-800">
                  <span>Estudante DEISI (25%)</span>
                  <span>−{preco(resumo.descontoEstudante)}</span>
                </div>
              )}
              {resumo.percentagem > 0 && (
                <div className="flex justify-between text-green-800">
                  <span>Cupão {resumo.codigo} ({resumo.percentagem}%)</span>
                  <span>−{preco(resumo.descontoCupao)}</span>
                </div>
              )}
              {resumo.codigo && resumo.percentagem === 0 && (
                <span className="text-amber-900">Cupão não reconhecido. Estimativa sem este cupão.</span>
              )}
              <strong className="flex justify-between border-t border-gray-200 pt-2 text-base">
                <span>Total estimado</span>
                <span>{preco(resumo.total)}</span>
              </strong>
            </div>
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
          <button className="botao claro" disabled={aComprar} onClick={fechar}>Fechar</button>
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
