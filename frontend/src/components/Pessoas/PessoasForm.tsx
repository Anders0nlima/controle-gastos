import { useState } from 'react';
import type { CriarPessoaDto } from '../../types';

interface PessoasFormProps {
  onSuccess: () => void;
  onSubmit: (data: CriarPessoaDto) => Promise<void>;
}

const PessoasForm = ({ onSuccess, onSubmit }: PessoasFormProps) => {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!nome.trim()) {
      setError('O nome é obrigatório.');
      return;
    }

    const idadeNum = parseInt(idade);
    if (isNaN(idadeNum) || idadeNum < 0) {
      setError('Informe uma idade válida (maior ou igual a zero).');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({ nome, idade: idadeNum });
      setSuccess('Pessoa cadastrada com sucesso!');
      setNome('');
      setIdade('');
      onSuccess(); // Atualiza a listagem
      
      // Limpa a mensagem de sucesso após 3 segundos
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.title || 'Erro ao cadastrar pessoa. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="card-title">Nova Pessoa</h3>
      
      {error && <div className="alert alert-error">⚠️ {error}</div>}
      {success && <div className="alert alert-success">✅ {success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nome">Nome completo</label>
          <input
            type="text"
            id="nome"
            className="form-input"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: João da Silva"
            maxLength={100}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="idade">Idade</label>
          <input
            type="number"
            id="idade"
            className="form-input"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            placeholder="Ex: 25"
            min="0"
            max="150"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Salvando...' : 'Cadastrar Pessoa'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PessoasForm;
