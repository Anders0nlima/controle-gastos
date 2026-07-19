using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Mvc;
using System;

namespace backend.Controllers
{
    /// <summary>
    /// Controller responsável pelos endpoints de Transações.
    /// Trata exceções da camada de serviço, retornando status 400 (Bad Request)
    /// quando regras de negócio são violadas (ex: menor de idade cadastrando receita).
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class TransacoesController : ControllerBase
    {
        private readonly TransacaoService _transacaoService;

        public TransacoesController(TransacaoService transacaoService)
        {
            _transacaoService = transacaoService;
        }

        // GET: api/transacoes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TransacaoResponseDto>>> GetTransacoes()
        {
            var transacoes = await _transacaoService.ListarTodasAsync();
            return Ok(transacoes);
        }

        // POST: api/transacoes
        [HttpPost]
        public async Task<ActionResult<TransacaoResponseDto>> PostTransacao([FromBody] CriarTransacaoDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                var novaTransacao = await _transacaoService.CriarAsync(dto);
                return CreatedAtAction(nameof(GetTransacoes), new { id = novaTransacao.Id }, novaTransacao);
            }
            catch (ArgumentException ex)
            {
                // Pessoa não encontrada
                return NotFound(new { mensagem = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                // Violação de regra de negócio (menor de 18 tentando cadastrar receita)
                return BadRequest(new { mensagem = ex.Message });
            }
        }
    }
}
