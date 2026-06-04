import { useForm } from 'react-hook-form'

function Ex4() {
  const { register, handleSubmit } = useForm()

  function enviar(dados) {
    console.log(dados)
  }

  return (
    <div>
      <h2>Exercício 4</h2>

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
    </div>
  )
}

export default Ex4