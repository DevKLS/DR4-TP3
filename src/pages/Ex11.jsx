import { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

function Ex11() {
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
        console.error("Erro ao buscar dados:", error)
      }
    }

    carregarUsuarios()
  }, [])

  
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
      name: 'Telefone',
      selector: row => row.telefone
    }
  ]

  return (
    <div>
      <h2>Exercício 11 - DataTable</h2>

      <DataTable
        columns={columns}
        data={usuarios}
        pagination
        noDataComponent="Nenhum registro encontrado" 
      />
    </div>
  )
}

export default Ex11