using System.ComponentModel.DataAnnotations;

namespace backend.DTOs
{
    /// <summary>
    /// DTO usado para a criação de uma nova Pessoa.
    /// Define as regras de validação de entrada (Data Annotations).
    /// </summary>
    public class CriarPessoaDto
    {
        [Required(ErrorMessage = "O nome é obrigatório.")]
        [MinLength(2, ErrorMessage = "O nome deve ter no mínimo 2 caracteres.")]
        [MaxLength(100, ErrorMessage = "O nome deve ter no máximo 100 caracteres.")]
        public string Nome { get; set; } = string.Empty;

        [Required(ErrorMessage = "A idade é obrigatória.")]
        [Range(0, 150, ErrorMessage = "A idade deve estar entre 0 e 150 anos.")]
        public int Idade { get; set; }
    }

    /// <summary>
    /// DTO usado para retornar os dados de uma Pessoa.
    /// Evita expor a Entidade diretamente (segurança e desacoplamento).
    /// </summary>
    public class PessoaResponseDto
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public int Idade { get; set; }
    }
}
