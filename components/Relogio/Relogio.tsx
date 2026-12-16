'use client'

import { useEffect, useState } from 'react'

export default function Relogio() {
  const [data, setData] = useState<Date | null>(null)

  useEffect(function () {
    function atualizar() {
      setData(new Date())
    }

    atualizar()
    const intervalo = setInterval(atualizar, 1000)
    return function () {
      clearInterval(intervalo)
    }
  }, [])

  return (
    <>
      <span>DIW {data?.getFullYear()}</span>
      <span>{data?.toLocaleTimeString('pt-PT')}</span>
    </>
  )
}
