import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

/**
 * Componente raiz da aplicação.
 * Configura o roteamento principal entre as páginas:
 * - /pessoas: Gerenciamento de pessoas
 * - /transacoes: Registro de transações
 * - /totais: Dashboard de consulta de totais
 */
function App() {
  return (
    <Router>
      <div className="app">
        <h1>Controle de Gastos</h1>
        <p>Aplicação em construção...</p>
        <Routes>
          <Route path="/" element={<Navigate to="/pessoas" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
