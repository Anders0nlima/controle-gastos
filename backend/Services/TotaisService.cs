using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Services
{
    /// <summary>
    /// Serviço que concentra a lógica de consulta e cálculo dos totais da aplicação.
    /// Utiliza LINQ para percorrer as pessoas e transações agregando os valores.
    /// </summary>
    public class TotaisService
    {
        private readonly AppDbContext _context;

        public TotaisService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<TotaisGeralDto> CalcularTotaisAsync()
        {
            var pessoasComTransacoes = await _context.Pessoas
                .Include(p => p.Transacoes)
                .ToListAsync();

            var totaisPessoas = new List<PessoaTotaisDto>();
            decimal totalGeralReceitas = 0;
            decimal totalGeralDespesas = 0;

            foreach (var pessoa in pessoasComTransacoes)
            {
                var receitas = pessoa.Transacoes
                    .Where(t => t.Tipo == TipoTransacao.Receita)
                    .Sum(t => t.Valor);

                var despesas = pessoa.Transacoes
                    .Where(t => t.Tipo == TipoTransacao.Despesa)
                    .Sum(t => t.Valor);

                totaisPessoas.Add(new PessoaTotaisDto
                {
                    NomePessoa = pessoa.Nome,
                    TotalReceitas = receitas,
                    TotalDespesas = despesas,
                    Saldo = receitas - despesas
                });

                totalGeralReceitas += receitas;
                totalGeralDespesas += despesas;
            }

            return new TotaisGeralDto
            {
                Pessoas = totaisPessoas,
                TotalGeralReceitas = totalGeralReceitas,
                TotalGeralDespesas = totalGeralDespesas,
                SaldoGeral = totalGeralReceitas - totalGeralDespesas
            };
        }
    }
}
