using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Services
{
    /// <summary>
    /// Classe de serviço para concentrar a lógica de negócio referente a Pessoas.
    /// Intermedeia a comunicação entre o Controller (recebimento das requisições HTTP)
    /// e o DbContext (persistência de dados no SQLite).
    /// </summary>
    public class PessoaService
    {
        private readonly AppDbContext _context;

        public PessoaService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<PessoaResponseDto>> ListarTodasAsync()
        {
            return await _context.Pessoas
                .Select(p => new PessoaResponseDto
                {
                    Id = p.Id,
                    Nome = p.Nome,
                    Idade = p.Idade
                })
                .ToListAsync();
        }

        public async Task<PessoaResponseDto> CriarAsync(CriarPessoaDto dto)
        {
            var pessoa = new Pessoa
            {
                Nome = dto.Nome,
                Idade = dto.Idade
            };

            _context.Pessoas.Add(pessoa);
            await _context.SaveChangesAsync();

            return new PessoaResponseDto
            {
                Id = pessoa.Id,
                Nome = pessoa.Nome,
                Idade = pessoa.Idade
            };
        }

        public async Task<bool> ExcluirAsync(int id)
        {
            var pessoa = await _context.Pessoas.FindAsync(id);
            if (pessoa == null)
                return false;

            // A exclusão em cascata configurada no AppDbContext 
            // garantirá que todas as transações desta pessoa sejam apagadas.
            _context.Pessoas.Remove(pessoa);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
