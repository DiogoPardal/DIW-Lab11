'use client'

import { useState } from 'react'

export default function Input() {
  const [texto, setTexto] = useState('')
  const [tecnologia, setTecnologia] = useState('')
  const [novaTarefa, setNovaTarefa] = useState('')
  const [tarefas, setTarefas] = useState<string[]>([])
  const [edicao, setEdicao] = useState<number | null>(null)

  function guardarTarefa() {
    const tarefa = novaTarefa.trim()
    if (!tarefa) return

    if (edicao === null) {
      setTarefas([...tarefas, tarefa])
    } else {
      setTarefas(tarefas.map((item, index) => index === edicao ? tarefa : item))
      setEdicao(null)
    }
    setNovaTarefa('')
  }

  function editarTarefa(index: number) {
    setEdicao(index)
    setNovaTarefa(tarefas[index])
  }

  function apagarTarefa(index: number) {
    setTarefas(tarefas.filter((_, i) => i !== index))
    if (edicao === index) {
      setEdicao(null)
      setNovaTarefa('')
    } else if (edicao !== null && index < edicao) {
      setEdicao(edicao - 1)
    }
  }

  return (
    <div>
      <h2>Input</h2>
      <section className="mt-4">
        <label htmlFor="texto">Escreve um texto</label>
        <input id="texto" value={texto} onChange={event => setTexto(event.target.value)} />
        <p>Texto digitado: {texto}</p>
      </section>
      <section className="mt-4">
        <label htmlFor="tecnologia">Seleciona uma tecnologia</label>
        <select id="tecnologia" value={tecnologia} onChange={event => setTecnologia(event.target.value)}>
          <option value="">Escolhe uma tecnologia</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="JavaScript">JavaScript</option>
        </select>
        <p>Tecnologia escolhida: {tecnologia}</p>
      </section>
      <section className="mt-4">
        <h2>Lista de tarefas</h2>
        <label htmlFor="tarefa">Tarefa</label>
        <input id="tarefa" value={novaTarefa} onChange={event => setNovaTarefa(event.target.value)} />
        <button className="botao mt-3" onClick={guardarTarefa}>{edicao === null ? 'Adicionar' : 'Guardar'}</button>
        <ul>
          {tarefas.map((tarefa, index) => (
            <li key={index}>
              {tarefa}
              <button className="mx-2 underline" onClick={() => editarTarefa(index)}>Editar</button>
              <button className="mx-2 underline" onClick={() => apagarTarefa(index)}>Apagar</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
