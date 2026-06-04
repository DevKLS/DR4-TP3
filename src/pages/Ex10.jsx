import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

function Ex10() {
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

  return (
    <div>
      <h2>Exercício 10 - Listar</h2>

      <ul>
        {usuarios.map(usuario => (
          <li key={usuario.id}>
            {usuario.nome} - {usuario.email}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Ex10