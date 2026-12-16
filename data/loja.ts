import type { Categoria, ItemCarrinho, Product } from '@/models/interfaces'

export const apiLoja = 'https://deisishop.pw.deisi.ulusofona.pt'

// O fetch só rejeita erros de rede. Também precisamos de verificar o estado HTTP.
export async function fetcher(url: string) {
  const resposta = await fetch(url)
  if (!resposta.ok) {
    throw new Error('Erro ao carregar os dados da loja: ' + resposta.status)
  }
  return resposta.json()
}

export function obterCategorias(): Promise<Categoria[]> {
  return fetcher(apiLoja + '/categories')
}

export function obterProdutos(categoriaId: number): Promise<Product[]> {
  return fetcher(apiLoja + '/products?category_id=' + categoriaId)
}

export function preco(valor: string | number) {
  return Number(valor).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })
}

// Em caso de meio cêntimo, a API arredonda para o cêntimo par.
function arredondarCentimos(valor: number) {
  const inteiro = Math.floor(valor)
  if (valor - inteiro === 0.5 && inteiro % 2 === 0) return inteiro
  return Math.round(valor)
}

export function calcularResumo(cart: ItemCarrinho[], estudante: boolean, cupao: string) {
  const codigo = cupao.trim().toLowerCase()
  let percentagem = 0
  if (codigo === 'diw') percentagem = 90
  if (codigo === 'black-friday') percentagem = 10

  let subtotal = 0
  for (const item of cart) {
    const centimos = Math.round(Number(item.price) * 100)
    subtotal += centimos * item.quantidade
  }

  // O cupão incide sobre o valor com desconto de estudante, sem arredondar entre descontos.
  const aposEstudante = estudante ? subtotal * 0.75 : subtotal
  const total = arredondarCentimos(aposEstudante * (100 - percentagem) / 100)
  const valorIntermedio = arredondarCentimos(aposEstudante)

  return {
    codigo,
    percentagem,
    subtotal: subtotal / 100,
    descontoEstudante: (subtotal - valorIntermedio) / 100,
    descontoCupao: (valorIntermedio - total) / 100,
    total: total / 100
  }
}
