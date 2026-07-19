import { useState, useEffect } from 'react';
import TransacoesForm from './TransacoesForm';
import TransacoesList from './TransacoesList';
import { getPessoas, getTransacoes, criarTransacao } from '../../services/api';
import type { Pessoa, Transacao, CriarTransacaoDto } from '../../types';

const TransacoesPage = () => {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [pessoasData, transacoesData] = await Promise.all([
        getPessoas(),
        getTransacoes()
      ]);
      setPessoas(pessoasData);
      setTransacoes(transacoesData);
      setError('');
    } catch (err) {
      setError('Falha ao carregar dados. Verifique se o servidor está rodando.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (data: CriarTransacaoDto) => {
    await criarTransacao(data);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Registro de Transações</h1>
      </div>
      
      {error && <div className="alert alert-error">⚠️ {error}</div>}
      
      <TransacoesForm 
        pessoas={pessoas} 
        onSubmit={handleCreate} 
        onSuccess={() => fetchData()} 
      />
      
      {loading ? (
        <div className="card"><p style={{textAlign: 'center'}}>Carregando...</p></div>
      ) : (
        <TransacoesList transacoes={transacoes} />
      )}
    </div>
  );
};

export default TransacoesPage;
