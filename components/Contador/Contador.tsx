'use client'

import { useEffect, useState } from 'react'

export default function Contador() {
  const [valores, setValores] = useState<number[]>([0])
  // O último número do histórico é o valor atual.
  const valor = valores[valores.length - 1]
  let cor = 'text-red-700'
  if (valor >= 4) cor = 'text-yellow-700'
  if (valor >= 8) cor = 'text-green-700'

  useEffect(function () {
    try {
      const lista = JSON.parse(localStorage.getItem('contador') || '[]')
      if (Array.isArray(lista) && lista.length && lista.every(n => Number.isInteger(n) && n >= 0 && n <= 10)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValores(lista)
      }
    } catch {
      // Mantém o valor inicial se o histórico não for válido.
    }
  }, [])

  function alterarValor(novo: number) {
    if (novo < 0 || novo > 10 || novo === valor) return
    const historico = [...valores, novo]
    setValores(historico)
    try {
      localStorage.setItem('contador', JSON.stringify(historico))
    } catch {
      // O contador continua a funcionar se o armazenamento estiver bloqueado.
    }
  }

  return (
    <section>
      <h2>Contador</h2>
      <p>Contador vai em <strong className={cor}>{valor}</strong>!</p>
      <div className="flex flex-wrap gap-2">
        <button className="botao" onClick={() => alterarValor(valor + 1)} disabled={valor === 10}>Aumentar</button>
        <button className="botao" onClick={() => alterarValor(valor - 1)} disabled={valor === 0}>Diminuir</button>
        <button className="botao claro" onClick={() => alterarValor(0)}>Repor</button>
      </div>
      <p>Histórico de valores</p>
      <ul className="flex flex-wrap list-none gap-3">
        {valores.map((numero, index) => <li key={index}>{numero}</li>)}
      </ul>
    </section>
  )
}
