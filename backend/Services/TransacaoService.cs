using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Services
{
    /// <summary>
    /// Classe de serviço para concentrar a lógica de negócio referente a Transações.
    /// Realiza também as validações principais (como a regra de menores de 18 anos)
    /// antes de persistir os dados no banco.
    /// </summary>
    public class TransacaoService
    {
        private readonly AppDbContext _context;

        public TransacaoService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<TransacaoResponseDto>> ListarTodasAsync()
        {
            return await _context.Transacoes
                .Include(t => t.Pessoa) // Carrega a Pessoa associada
                .Select(t => new TransacaoResponseDto
                {
                    Id = t.Id,
                    Descricao = t.Descricao,
                    Valor = t.Valor,
                    Tipo = t.Tipo,
                    PessoaId = t.PessoaId,
                    NomePessoa = t.Pessoa.Nome
                })
                .ToListAsync();
        }

        public async Task<TransacaoResponseDto> CriarAsync(CriarTransacaoDto dto)
        {
            var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);

            if (pessoa == null)
            {
                throw new ArgumentException("Pessoa não encontrada.");
            }

            // REGRA DE NEGÓCIO: Menores de 18 anos só podem ter despesas
            if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
            {
                throw new InvalidOperationException("Menores de 18 anos não podem cadastrar receitas. Apenas despesas são permitidas.");
            }

            var transacao = new Transacao
            {
                Descricao = dto.Descricao,
                Valor = dto.Valor,
                Tipo = dto.Tipo,
                PessoaId = dto.PessoaId
            };

            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();

            return new TransacaoResponseDto
            {
                Id = transacao.Id,
                Descricao = transacao.Descricao,
                Valor = transacao.Valor,
                Tipo = transacao.Tipo,
                PessoaId = transacao.PessoaId,
                NomePessoa = pessoa.Nome
            };
        }
    }
}
