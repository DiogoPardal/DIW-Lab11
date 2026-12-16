import type { Categoria, Product } from '@/models/interfaces'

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
