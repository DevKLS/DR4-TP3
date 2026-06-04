import { useForm } from 'react-hook-form'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

function Ex9() {
  const { register, handleSubmit, reset } = useForm()

  async function enviar(dados) {
    try {
      await addDoc(
        collection(db, 'usuarios'),
        dados
      )

      alert('Usuário cadastrado!')

      reset()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      <h2>Exercício 9 - Inserir</h2>

      <form onSubmit={handleSubmit(enviar)}>
        <input
          placeholder="Nome"
          {...register('nome')}
        />

        <input
          placeholder="Email"
          {...register('email')}
        />

        <input
          placeholder="Telefone"
          {...register('telefone')}
        />

        <button type="submit">
          Salvar
        </button>
      </form>
    </div>
  )
}

export default Ex9