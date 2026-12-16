// Formato devolvido pela API da DEISI Shop.
export interface Rating {
  rate: number
  count: number
}

export interface Product {
  id: number
  title: string
  price: string
  description: string
  category: string
  image?: string | null
  rating: Rating
}

export interface ItemCarrinho extends Product {
  quantidade: number
}

export interface BuyResponse {
  totalCost: string
  reference: string
  message: string
  error?: string
}

export interface Categoria {
  id: number
  name: string
}
