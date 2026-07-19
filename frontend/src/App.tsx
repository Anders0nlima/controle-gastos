import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import PessoasPage from './components/Pessoas/PessoasPage';
import TransacoesPage from './components/Transacoes/TransacoesPage';
import TotaisPage from './components/Totais/TotaisPage';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/pessoas" replace />} />
          <Route path="/pessoas" element={<PessoasPage />} />
          <Route path="/transacoes" element={<TransacoesPage />} />
          <Route path="/totais" element={<TotaisPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
