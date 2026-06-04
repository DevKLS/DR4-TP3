import { useState } from 'react'
import { useForm } from 'react-hook-form'

function Ex16() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [endereco, setEndereco] = useState(null)
  const [carregando, setCarregando] = useState(false)

  async function buscarCep(dados) {
    setCarregando(true)
    setEndereco(null)
    const cepLimpo = dados.cep.replace(/\D/g, '')

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      const resultado = await response.json()
      if (resultado.erro) {
        alert("CEP não encontrado.")
      } else {
        setEndereco(resultado)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="exercise-card">
      <h2>Exercício 16 - ViaCEP</h2>

      <form onSubmit={handleSubmit(buscarCep)} className="form-group">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <input
            type="text"
            placeholder="Digite o CEP"
            maxLength="9"
            {...register('cep', {
              required: "CEP obrigatório",
              pattern: { value: /^[0-9]{5}-?[0-9]{3}$/, message: "Formato inválido" }
            })}
          />
          {errors.cep && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.cep.message}</span>}
        </div>

        <button type="submit" className="btn-submit" disabled={carregando}>
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {endereco && (
        <div className="result-box">
          <div className="result-item"><strong>Logradouro:</strong> <span>{endereco.logradouro}</span></div>
          <div className="result-item"><strong>Bairro:</strong> <span>{endereco.bairro}</span></div>
          <div className="result-item"><strong>Cidade:</strong> <span>{endereco.localidade}</span></div>
          <div className="result-item"><strong>Estado:</strong> <span>{endereco.uf}</span></div>
        </div>
      )}
    </div>
  )
}

export default Ex16