import type { Metadata } from 'next'
import Link from 'next/link'
import Relogio from '@/components/Relogio/Relogio'
import './globals.css'

export const metadata: Metadata = {
  title: 'DEISI Shop | DIW',
  description: 'Loja da DEISI e exercícios de Desenvolvimento de Interfaces Web.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>
        <header>
          <h1><Link href="/produtos">DEISI Shop</Link></h1>
          <nav aria-label="Navegação principal">
            <Link href="/">Início</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/caracteristicas">Características</Link>
            <Link href="/tecnologias">Tecnologias</Link>
            <Link href="/contador">Contador</Link>
            <Link href="/input">Input</Link>
            <Link href="/categorias">Categorias</Link>
            <Link href="/produtos">Produtos</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <Relogio />
        </footer>
      </body>
    </html>
  )
}
