import './App.css'
import { useState } from 'react'

import Ex1 from './pages/Ex1'
import Ex2 from './pages/Ex2'
import Ex3 from './pages/Ex3'
import Ex4 from './pages/Ex4'
import Ex5 from './pages/Ex5'
import Ex6 from './pages/Ex6'
import Ex7 from './pages/Ex7'
import Ex8 from './pages/Ex8'
import Ex9 from './pages/Ex9'
import Ex10 from './pages/Ex10'
import Ex11 from './pages/Ex11'
import Ex12 from './pages/Ex12'
import Ex13 from './pages/Ex13'
import Ex14 from './pages/Ex14'
import Ex15 from './pages/Ex15'
import Ex16 from './pages/Ex16'

function App() {
  const [exercicio, setExercicio] = useState(1)

  const renderizarExercicio = () => {
    switch (exercicio) {
      case 1: return <Ex1 />
      case 2: return <Ex2 />
      case 3: return <Ex3 />
      case 4: return <Ex4 />
      case 5: return <Ex5 />
      case 6: return <Ex6 />
      case 7: return <Ex7 />
      case 8: return <Ex8 />
      case 9: return <Ex9 />
      case 10: return <Ex10 />
      case 11: return <Ex11 />
      case 12: return <Ex12 />
      case 13: return <Ex13 />
      case 14: return <Ex14 />
      case 15: return <Ex15 />
      case 16: return <Ex16 />
      default: return <Ex1 />
    }
  }

  return (
    <div className="container">
      <h1 className="main-title">TP3 - Desenvolvimento Web com React</h1>

      <div className="menu">
        {[...Array(16)].map((_, index) => {
          const numeroEx = index + 1;
          const isActive = exercicio === numeroEx;
          
          return (
            <button
              key={numeroEx}
              className={`btn-exercise ${isActive ? 'active' : ''}`}
              onClick={() => setExercicio(numeroEx)}
            >
              Ex {numeroEx}
            </button>
          )
        })}
      </div>

      <div className="conteudo">
        {renderizarExercicio()}
      </div>
    </div>
  )
}

export default App