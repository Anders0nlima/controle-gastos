import { useState, useEffect } from 'react';
import { getTotais } from '../../services/api';
import type { TotaisGeral } from '../../types';
import './Totais.css';

const TotaisPage = () => {
  const [totais, setTotais] = useState<TotaisGeral | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTotais = async () => {
      try {
        setLoading(true);
        const data = await getTotais();
        setTotais(data);
        setError('');
      } catch (err) {
        setError('Falha ao carregar totais. Verifique se o servidor está rodando.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTotais();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="page-header"><h1>Dashboard de Totais</h1></div>
        <div className="card"><p style={{textAlign: 'center'}}>Carregando...</p></div>
      </div>
    );
  }

  if (error || !totais) {
    return (
      <div className="page-container">
        <div className="page-header"><h1>Dashboard de Totais</h1></div>
        <div className="alert alert-error">⚠️ {error || 'Erro ao carregar dados'}</div>
      </div>
    );
  }

  const isSaldoGeralPositivo = totais.saldoGeral >= 0;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard de Totais</h1>
      </div>

      <div className="page-header" style={{ marginBottom: 'var(--spacing-md)' }}>
        <h2>Saldos por Pessoa</h2>
      </div>

      {totais.pessoas.length === 0 ? (
        <div className="card empty-state">
          <p>Nenhuma pessoa cadastrada para exibir o saldo.</p>
        </div>
      ) : (
        <div className="pessoas-grid">
          {totais.pessoas.map((p, index) => {
            const isPositivo = p.saldo >= 0;
            return (
              <div key={index} className="pessoa-card">
                <div className="pessoa-card-header">
                  <span className="pessoa-name">{p.nomePessoa}</span>
                  <span className={`pessoa-saldo ${isPositivo ? 'positivo' : 'negativo'}`}>
                    {formatCurrency(p.saldo)}
                  </span>
                </div>
                <div className="pessoa-details">
                  <div className="detail-row">
                    <span className="detail-label">Receitas:</span>
                    <span className="detail-value" style={{color: 'var(--color-success)'}}>
                      {formatCurrency(p.totalReceitas)}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Despesas:</span>
                    <span className="detail-value" style={{color: 'var(--color-danger)'}}>
                      {formatCurrency(p.totalDespesas)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="page-header" style={{ marginTop: 'var(--spacing-xl)', marginBottom: 'var(--spacing-md)', borderTop: '1px solid #eaedf1', paddingTop: 'var(--spacing-lg)' }}>
        <h2>Total Geral</h2>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card receitas">
          <div className="stat-label">Total de Receitas</div>
          <div className="stat-value receita">+{formatCurrency(totais.totalGeralReceitas)}</div>
        </div>
        
        <div className="stat-card despesas">
          <div className="stat-label">Total de Despesas</div>
          <div className="stat-value despesa">-{formatCurrency(totais.totalGeralDespesas)}</div>
        </div>
        
        <div className={`stat-card ${isSaldoGeralPositivo ? 'saldo-positivo' : 'saldo-negativo'}`}>
          <div className="stat-label">Saldo Líquido</div>
          <div className={`stat-value ${isSaldoGeralPositivo ? 'saldo-positivo' : 'saldo-negativo'}`}>
            {formatCurrency(totais.saldoGeral)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotaisPage;
