using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    /// <summary>
    /// Controller responsável por expor os endpoints da API para a entidade Pessoa.
    /// Recebe as chamadas HTTP do front-end e delega as operações para o PessoaService.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class PessoasController : ControllerBase
    {
        private readonly PessoaService _pessoaService;

        public PessoasController(PessoaService pessoaService)
        {
            _pessoaService = pessoaService;
        }

        // GET: api/pessoas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PessoaResponseDto>>> GetPessoas()
        {
            var pessoas = await _pessoaService.ListarTodasAsync();
            return Ok(pessoas);
        }

        // POST: api/pessoas
        [HttpPost]
        public async Task<ActionResult<PessoaResponseDto>> PostPessoa([FromBody] CriarPessoaDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var novaPessoa = await _pessoaService.CriarAsync(dto);
            // Retorna 201 Created (não temos GET {id} implementado, então retornamos a própria rota)
            return CreatedAtAction(nameof(GetPessoas), new { id = novaPessoa.Id }, novaPessoa);
        }

        // DELETE: api/pessoas/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePessoa(int id)
        {
            var excluido = await _pessoaService.ExcluirAsync(id);
            if (!excluido)
                return NotFound();

            return NoContent();
        }
    }
}
