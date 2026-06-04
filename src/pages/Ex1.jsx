import { useState } from 'react'

function Ex1() {
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')

  function enviar(e) {
    e.preventDefault()

    console.log({
      nome,
      telefone
    })
  }

  return (
    <div>
      <h2>Exercício 1</h2>

      <form onSubmit={enviar}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="text"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />

        <button type="submit">
          Enviar
        </button>
      </form>
    </div>
  )
}

export default Ex1