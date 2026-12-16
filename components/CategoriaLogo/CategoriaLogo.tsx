export default function CategoriaLogo({ nome }: { nome: string }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" role="img" aria-label={`Logo de ${nome}`}>
      {nome === 'T-shirts' && <path d="M22 10 12 14 5 24l10 7 4-5v28h26V26l4 5 10-7-7-10-10-4c-2 6-18 6-20 0Z" />}
      {nome === 'Canecas' && <><path d="M12 16h32v25c0 8-5 13-13 13h-6c-8 0-13-5-13-13V16Z" /><path d="M44 22h5c10 0 10 16 0 16h-5" /></>}
      {nome === 'Meias' && <path d="M25 9h18v23c0 5 2 8 6 10 5 3 4 10-1 12-3 2-7 1-10-1L19 42c-4-2-4-7 0-10l6-5V9Z" />}
      {!['T-shirts', 'Canecas', 'Meias'].includes(nome) && <path d="M10 20h44v34H10zM10 20l7-10h30l7 10M25 20v10h14V20" />}
    </svg>
  )
}
