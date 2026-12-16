import Link from 'next/link'
import { obterCategorias } from '@/data/loja'
import CategoriaLogo from '@/components/CategoriaLogo/CategoriaLogo'

export default async function CategoriasPage() {
  const categorias = await obterCategorias().catch(() => null)
  if (!categorias) return <p>Não foi possível carregar as categorias da loja.</p>

  return (
    <section>
      <h2>Categorias</h2>
      <div className="grelha">
        {categorias.map(categoria => (
          <Link key={categoria.id} href={`/categorias/${categoria.id}`} className="rounded-xl bg-white p-6">
            <CategoriaLogo nome={categoria.name} />
            <h3 className="mt-4 font-bold underline">{categoria.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  )
}
