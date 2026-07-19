import { TipoTransacao } from '../../types';
import type { Transacao } from '../../types';

interface TransacoesListProps {
  transacoes: Transacao[];
}

const TransacoesList = ({ transacoes }: TransacoesListProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="card">
      <h3 className="card-title">Transações Registradas</h3>
      
      {transacoes.length === 0 ? (
        <div className="empty-state">
          <p>Nenhuma transação registrada ainda.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pessoa</th>
                <th>Descrição</th>
                <th>Tipo</th>
                <th style={{ textAlign: 'right' }}>Valor</th>
              </tr>
            </thead>
            <tbody>
              {transacoes.map((t) => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 500 }}>{t.nomePessoa}</td>
                  <td>{t.descricao}</td>
                  <td>
                    {t.tipo === TipoTransacao.Receita ? (
                      <span style={{ 
                        backgroundColor: '#e6f4ea', 
                        color: '#1e8e3e', 
                        padding: '4px 8px', 
                        borderRadius: '4px', 
                        fontSize: '0.8rem',
                        fontWeight: 600
                      }}>RECEITA</span>
                    ) : (
                      <span style={{ 
                        backgroundColor: '#fce8e6', 
                        color: '#d93025', 
                        padding: '4px 8px', 
                        borderRadius: '4px', 
                        fontSize: '0.8rem',
                        fontWeight: 600
                      }}>DESPESA</span>
                    )}
                  </td>
                  <td style={{ 
                    textAlign: 'right', 
                    fontWeight: 600,
                    color: t.tipo === TipoTransacao.Receita ? 'var(--color-success)' : 'var(--color-danger)'
                  }}>
                    {t.tipo === TipoTransacao.Receita ? '+' : '-'} {formatCurrency(t.valor)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransacoesList;
