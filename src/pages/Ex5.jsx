import { useForm } from 'react-hook-form'

function Ex5() {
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
      <h2>Exercício 5</h2>

      <form onSubmit={handleSubmit(enviar)}>
        <input
          placeholder="Nome"
          {...register('nome')}
        />

        <input
          placeholder="Telefone"
          {...register('telefone', {
            required: 'Telefone obrigatório',
            pattern: {
              value: /^[0-9]+$/,
              message: 'Digite apenas números'
            }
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

export default Ex5