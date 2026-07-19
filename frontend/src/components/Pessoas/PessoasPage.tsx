import { useState, useEffect } from 'react';
import PessoasForm from './PessoasForm';
import PessoasList from './PessoasList';
import { getPessoas, criarPessoa, excluirPessoa } from '../../services/api';
import type { Pessoa, CriarPessoaDto } from '../../types';
import './Pessoas.css';

const PessoasPage = () => {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPessoas = async () => {
    try {
      setLoading(true);
      const data = await getPessoas();
      setPessoas(data);
      setError('');
    } catch (err) {
      setError('Falha ao carregar a lista de pessoas. Verifique se o servidor está rodando.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPessoas();
  }, []);

  const handleCreate = async (data: CriarPessoaDto) => {
    await criarPessoa(data);
  };

  const handleDelete = async (id: number) => {
    try {
      await excluirPessoa(id);
      await fetchPessoas();
    } catch (err) {
      alert('Erro ao excluir pessoa. Tente novamente.');
      console.error(err);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gerenciar Pessoas</h1>
      </div>
      
      {error && <div className="alert alert-error">⚠️ {error}</div>}
      
      <PessoasForm onSubmit={handleCreate} onSuccess={fetchPessoas} />
      
      {loading ? (
        <div className="card"><p style={{textAlign: 'center'}}>Carregando...</p></div>
      ) : (
        <PessoasList pessoas={pessoas} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default PessoasPage;
