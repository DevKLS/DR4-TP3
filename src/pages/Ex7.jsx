import { useForm } from 'react-hook-form'

function Ex7() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  function enviar(dados) {
    console.log(dados)
  }

  return (
    <div>
      <h2>Exercício 7</h2>

      <form onSubmit={handleSubmit(enviar)}>
        <input
          placeholder="Nome"
          {...register('nome', {
            required: 'Nome obrigatório'
          })}
        />

        {errors.nome && (
          <p>{errors.nome.message}</p>
        )}

        <input
          placeholder="Email"
          {...register('email', {
            required: 'Email obrigatório'
          })}
        />

        {errors.email && (
          <p>{errors.email.message}</p>
        )}

        <input
          placeholder="Telefone"
          {...register('telefone', {
            required: 'Telefone obrigatório'
          })}
        />

        {errors.telefone && (
          <p>{errors.telefone.message}</p>
        )}

        <button type="submit">
          Enviar
        </button>
      </form>
    </div>
  )
}

export default Ex7