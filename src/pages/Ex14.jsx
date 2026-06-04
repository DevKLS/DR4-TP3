import { useEffect, useState } from 'react'

import { useForm } from 'react-hook-form'

import DataTable from 'react-data-table-component'

import {
  collection,
  getDocs,
  updateDoc,
  doc
} from 'firebase/firestore'

import { db } from '../firebase/config'

function Ex14() {
  const {
    register,
    handleSubmit,
    setValue
  } = useForm()

  const [usuarios, setUsuarios] = useState([])
  const [idSelecionado, setIdSelecionado] = useState('')

  useEffect(() => {
    carregarUsuarios()
  }, [])

  async function carregarUsuarios() {
    const snapshot = await getDocs(
      collection(db, 'usuarios')
    )

    const lista = snapshot.docs.map(docItem => ({
      id: docItem.id,
      ...docItem.data()
    }))

    setUsuarios(lista)
  }

  function selecionar(usuario) {
    setIdSelecionado(usuario.id)

    setValue('nome', usuario.nome)
    setValue('email', usuario.email)
    setValue('telefone', usuario.telefone)
  }

  async function alterar(dados) {
    await updateDoc(
      doc(db, 'usuarios', idSelecionado),
      dados
    )

    alert('Registro atualizado')

    carregarUsuarios()
  }

  const columns = [
    {
      name: 'Nome',
      selector: row => row.nome
    },
    {
      name: 'Email',
      selector: row => row.email
    },
    {
      name: 'Editar',
      cell: row => (
        <button
          onClick={() => selecionar(row)}
        >
          Editar
        </button>
      )
    }
  ]

  return (
    <div>
      <h2>Exercício 14 - Alterar</h2>

      <form onSubmit={handleSubmit(alterar)}>
        <input {...register('nome')} />

        <input {...register('email')} />

        <input {...register('telefone')} />

        <button type="submit">
          Atualizar
        </button>
      </form>

      <DataTable
        columns={columns}
        data={usuarios}
        pagination
      />
    </div>
  )
}

export default Ex14