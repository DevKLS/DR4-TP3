import { useForm } from 'react-hook-form'

import {
  signInWithEmailAndPassword
} from 'firebase/auth'

import { auth } from '../firebase/config'

function Ex15() {
  const {
    register,
    handleSubmit
  } = useForm()

  async function login(dados) {
    try {
      await signInWithEmailAndPassword(
        auth,
        dados.email,
        dados.senha
      )

      alert('Login realizado com sucesso')
    } catch (error) {
      console.error(error)

      alert('Usuário ou senha inválidos')
    }
  }

  return (
    <div>
      <h2>Exercício 15 - Login Firebase</h2>

      <form onSubmit={handleSubmit(login)}>
        <input
         type="email"
         placeholder="Email"
         autoComplete="email"
        {...register('email')}
        />

        <input
          type="password"
          placeholder="Senha"
          autoComplete="current-password"
         {...register('senha')}
        />

        <button type="submit">
          Entrar
        </button>
      </form>
    </div>
  )
}

export default Ex15