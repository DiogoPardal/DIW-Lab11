'use client'

import { useState } from "react"

export default function InputTest() {
    const [texto, setTexto] = useState('')
    return  <section>
                <h2>Inputs de Teste</h2>
                <input type="text" onChange={evento => setTexto(evento.target.value)}/>
                <p> Teste com algum {texto} </p>
            </section>

}