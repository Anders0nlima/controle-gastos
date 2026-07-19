using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    /// <summary>
    /// Controller para o endpoint de Dashboards/Totais.
    /// Apenas expõe a consulta agregada de valores para o frontend.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class TotaisController : ControllerBase
    {
        private readonly TotaisService _totaisService;

        public TotaisController(TotaisService totaisService)
        {
            _totaisService = totaisService;
        }

        // GET: api/totais
        [HttpGet]
        public async Task<ActionResult<TotaisGeralDto>> GetTotais()
        {
            var totais = await _totaisService.CalcularTotaisAsync();
            return Ok(totais);
        }
    }
}
