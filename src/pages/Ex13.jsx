import { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'

import {
  collection,
  getDocs,
  deleteDoc,
  doc
} from 'firebase/firestore'

import { db } from '../firebase/config'

function Ex13() {
  const [usuarios, setUsuarios] = useState([])

 
  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const snapshot = await getDocs(collection(db, 'usuarios'))
        const lista = snapshot.docs.map(docItem => ({
          id: docItem.id,
          ...docItem.data()
        }))
        setUsuarios(lista)
      } catch (error) {
        console.error("Erro ao carregar usuários:", error)
      }
    }

    carregarUsuarios()
  }, [])

  
  async function excluir(id) {
    const confirmar = window.confirm("Tem certeza que deseja excluir este usuário?")
    
    if (confirmar) {
      try {
       
        await deleteDoc(doc(db, 'usuarios', id))
        
      
        setUsuarios(usuariosAnteriores => 
          usuariosAnteriores.filter(usuario => usuario.id !== id)
        )
      } catch (error) {
        console.error("Erro ao excluir usuário:", error)
      }
    }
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
      name: 'Excluir',
      cell: row => (
        <button
          onClick={() => excluir(row.id)}
          style={{
            backgroundColor: '#ff4d4d',
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Excluir
        </button>
      )
    }
  ]

  return (
    <div>
      <h2>Exercício 13 - Excluir</h2>

      <DataTable
        columns={columns}
        data={usuarios}
        pagination
        noDataComponent="Nenhum usuário cadastrado"
      />
    </div>
  )
}

export default Ex13