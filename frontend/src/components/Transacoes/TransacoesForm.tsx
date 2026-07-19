import { useState, useEffect } from 'react';
import { TipoTransacao } from '../../types';
import type { CriarTransacaoDto, Pessoa } from '../../types';

interface TransacoesFormProps {
  pessoas: Pessoa[];
  onSuccess: () => void;
  onSubmit: (data: CriarTransacaoDto) => Promise<void>;
}

/**
 * Componente de Formulário para registrar novas transações.
 * 
 * REGRA DE NEGÓCIO: Se a pessoa selecionada tiver menos de 18 anos, 
 * o sistema obriga a transação a ser do tipo "Despesa" e desabilita "Receita".
 */
const TransacoesForm = ({ pessoas, onSuccess, onSubmit }: TransacoesFormProps) => {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState<TipoTransacao>(TipoTransacao.Despesa);
  const [pessoaId, setPessoaId] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Limpar form quando seleciona pessoa e é menor de idade (força despesa)
  useEffect(() => {
    if (pessoaId) {
      const pessoaSelecionada = pessoas.find(p => p.id === parseInt(pessoaId));
      if (pessoaSelecionada && pessoaSelecionada.idade < 18) {
        setTipo(TipoTransacao.Despesa);
      }
    }
  }, [pessoaId, pessoas]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!descricao.trim()) {
      setError('A descrição é obrigatória.');
      return;
    }

    const valorNum = parseFloat(valor);
    if (isNaN(valorNum) || valorNum <= 0) {
      setError('Informe um valor válido e maior que zero.');
      return;
    }

    if (!pessoaId) {
      setError('Selecione a pessoa associada a esta transação.');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({ 
        descricao, 
        valor: valorNum, 
        tipo, 
        pessoaId: parseInt(pessoaId) 
      });
      
      setSuccess('Transação registrada com sucesso!');
      setDescricao('');
      setValor('');
      // Mantemos a mesma pessoa selecionada e o mesmo tipo para facilitar múltiplos cadastros
      onSuccess();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.mensagem || 'Erro ao registrar transação.');
    } finally {
      setLoading(false);
    }
  };

  const pessoaSelecionada = pessoas.find(p => p.id === parseInt(pessoaId));
  const isMenor = pessoaSelecionada && pessoaSelecionada.idade < 18;

  return (
    <div className="card">
      <h3 className="card-title">Nova Transação</h3>
      
      {error && <div className="alert alert-error">⚠️ {error}</div>}
      {success && <div className="alert alert-success">✅ {success}</div>}
      
      {isMenor && (
        <div className="alert alert-error" style={{ fontSize: '0.85rem' }}>
          ℹ️ {pessoaSelecionada.nome} é menor de idade (menos de 18 anos). Apenas despesas podem ser registradas.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="pessoaId">Pessoa</label>
          <select 
            id="pessoaId" 
            className="form-input"
            value={pessoaId}
            onChange={(e) => setPessoaId(e.target.value)}
          >
            <option value="">-- Selecione uma pessoa --</option>
            {pessoas.map(p => (
              <option key={p.id} value={p.id}>{p.nome}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição</label>
          <input
            type="text"
            id="descricao"
            className="form-input"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex: Compra de supermercado"
            maxLength={200}
          />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
          <div className="form-group">
            <label htmlFor="valor">Valor (R$)</label>
            <input
              type="number"
              id="valor"
              className="form-input"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0.01"
            />
          </div>

          <div className="form-group">
            <label>Tipo de Transação</label>
            <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'normal' }}>
                <input
                  type="radio"
                  name="tipo"
                  value={TipoTransacao.Despesa}
                  checked={tipo === TipoTransacao.Despesa}
                  onChange={() => setTipo(TipoTransacao.Despesa)}
                />
                Despesa
              </label>
              
              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                cursor: isMenor ? 'not-allowed' : 'pointer', 
                fontWeight: 'normal',
                opacity: isMenor ? 0.5 : 1
              }}>
                <input
                  type="radio"
                  name="tipo"
                  value={TipoTransacao.Receita}
                  checked={tipo === TipoTransacao.Receita}
                  onChange={() => setTipo(TipoTransacao.Receita)}
                  disabled={isMenor} // Bloqueia radio button se for menor de idade
                />
                Receita
              </label>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Salvando...' : 'Registrar Transação'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransacoesForm;
