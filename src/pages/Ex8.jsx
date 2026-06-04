import { useForm } from 'react-hook-form'

function Ex8() {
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
      <h2>Exercício 8</h2>

      <form onSubmit={handleSubmit(enviar)}>
        <input
          placeholder="Nome"
          {...register('nome', {
            required: 'Nome obrigatório'
          })}
        />

        <input
          placeholder="Email"
          {...register('email', {
            required: 'Email obrigatório',
            pattern: {
              value:
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Email inválido'
            }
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

        <button type="submit">
          Enviar
        </button>
      </form>
    </div>
  )
}

export default Ex8