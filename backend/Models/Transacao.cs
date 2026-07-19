using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    public enum TipoTransacao
    {
        Despesa = 0,
        Receita = 1
    }

    /// <summary>
    /// Entidade que representa uma transação financeira (Receita ou Despesa) de uma pessoa.
    /// Contém a chave estrangeira (PessoaId) que garante o vínculo com a entidade Pessoa.
    /// </summary>
    public class Transacao
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal Valor { get; set; }

        [Required]
        public TipoTransacao Tipo { get; set; }

        [Required]
        public int PessoaId { get; set; }

        // Propriedade de navegação
        [ForeignKey("PessoaId")]
        public Pessoa Pessoa { get; set; } = null!;
    }
}
