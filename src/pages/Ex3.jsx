import { useState } from 'react'

function Ex3() {
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [erro, setErro] = useState('')

  function enviar(e) {
    e.preventDefault()

    if (!nome || !telefone) {
      setErro('Preencha todos os campos')
      return
    }

    if (isNaN(telefone)) {
      setErro('Telefone deve conter apenas números')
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
      <h2>Exercício 3</h2>

      <form onSubmit={enviar}>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome"
        />

        <input
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          placeholder="Telefone"
        />

        <button type="submit">
          Enviar
        </button>
      </form>

      <p>{erro}</p>
    </div>
  )
}

export default Ex3