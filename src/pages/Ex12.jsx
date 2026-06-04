import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import DataTable from 'react-data-table-component'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

function Ex12() {
  const {
    register,
    handleSubmit,
    setValue
  } = useForm()

  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const snapshot = await getDocs(
          collection(db, 'usuarios')
        )

        const lista = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))

        setUsuarios(lista)
      } catch (error) {
        console.error("Erro ao carregar usuários:", error)
      }
    }
    
    carregarUsuarios()
  }, [])

  function selecionar(usuario) {
    setValue('nome', usuario.nome)
    setValue('email', usuario.email)
    setValue('telefone', usuario.telefone)
  }

 
  function enviar(dados) {
    console.log(dados)
  }

  const columns = [
    {
      name: 'Nome',
      selector: row => row.nome,
      sortable: true
    },
    {
      name: 'Email',
      selector: row => row.email
    },
    {
      name: 'Selecionar',
      cell: row => (
        <button
          type="button"
          onClick={() => selecionar(row)}
        >
          Selecionar
        </button>
      )
    }
  ]

  return (
    <div>
      <h2>Exercício 12 - Obter por ID</h2>

      <form onSubmit={handleSubmit(enviar)} style={{ marginBottom: '20px' }}>
        <input {...register('nome')} placeholder="Nome" />
        <input {...register('email')} placeholder="Email" />
        <input {...register('telefone')} placeholder="Telefone" />

        <button type="submit">
          Salvar
        </button>
      </form>

      <DataTable
        columns={columns}
        data={usuarios}
        pagination
        noDataComponent="Nenhum usuário carregado"
      />
    </div>
  )
} 

export default Ex12