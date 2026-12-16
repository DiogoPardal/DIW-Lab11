'use client'

import { useEffect, useState } from 'react'

export default function Like({ title }: { title: string }) {
  // Cada título tem uma contagem independente no navegador.
  const chave = 'likes:' + title
  const [likes, setLikes] = useState<number | null>(null)

  useEffect(function () {
    try {
      const guardados = Number(localStorage.getItem(chave)) || 0
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLikes(guardados)
    } catch {
      setLikes(0)
    }
  }, [chave])

  useEffect(function () {
    if (likes === null) return
    console.log(title, likes)
  }, [likes, title])

  function adicionarLike() {
    if (likes === null) return
    setLikes(likes + 1)
    try {
      localStorage.setItem(chave, String(likes + 1))
    } catch {
      // Sem armazenamento, a contagem mantém-se apenas nesta página.
    }
  }

  return (
    <button className="botao claro my-3" onClick={adicionarLike}
      aria-label={`Dar like a ${title}. Total: ${likes ?? 0}`}>
      ♥ {likes ?? 0}
    </button>
  )
}
