import { useState } from 'react'

function Ex2() {
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [erro, setErro] = useState('')

  function enviar(e) {
    e.preventDefault()

    if (!nome || !telefone) {
      setErro('Nome e telefone são obrigatórios')
      return
    }

    setErro('')

    console.log({
      nome,
      telefone
    })
  }

  return (
    <div>
      <h2>Exercício 2</h2>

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

      <p>{erro}</p>
    </div>
  )
}

export default Ex2