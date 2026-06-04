import { useState } from 'react'
import { useForm } from 'react-hook-form'

function Ex6() {
  const {
    register,
    handleSubmit
  } = useForm()

  const [json, setJson] = useState('')

  function enviar(dados) {
    setJson(
      JSON.stringify(dados, null, 2)
    )
  }

  return (
    <div>
      <h2>Exercício 6</h2>

      <form onSubmit={handleSubmit(enviar)}>
        <input
          placeholder="Nome"
          {...register('nome')}
        />

        <input
          placeholder="Telefone"
          {...register('telefone')}
        />

        <button type="submit">
          Enviar
        </button>
      </form>

      <pre>
        {json}
      </pre>
    </div>
  )
}

export default Ex6