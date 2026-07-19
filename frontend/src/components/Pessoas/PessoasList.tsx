import type { Pessoa } from '../../types';

interface PessoasListProps {
  pessoas: Pessoa[];
  onDelete: (id: number) => Promise<void>;
}

const PessoasList = ({ pessoas, onDelete }: PessoasListProps) => {
  const handleDelete = (id: number, nome: string) => {
    if (window.confirm(`Tem certeza que deseja excluir ${nome}? Todas as transações desta pessoa também serão excluídas.`)) {
      onDelete(id);
    }
  };

  return (
    <div className="card">
      <h3 className="card-title">Pessoas Cadastradas</h3>
      
      {pessoas.length === 0 ? (
        <div className="empty-state">
          <p>Nenhuma pessoa cadastrada ainda.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Idade</th>
                <th style={{ width: '100px', textAlign: 'center' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pessoas.map((pessoa) => (
                <tr key={pessoa.id}>
                  <td>#{pessoa.id}</td>
                  <td style={{ fontWeight: 500 }}>{pessoa.nome}</td>
                  <td>{pessoa.idade} anos</td>
                  <td style={{ textAlign: 'center' }}>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(pessoa.id, pessoa.nome)}
                      title="Excluir pessoa e suas transações"
                    >
                      Excluir
                    </button>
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

export default PessoasList;
