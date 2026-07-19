using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    /// <summary>
    /// Entidade que representa uma Pessoa no banco de dados.
    /// Armazena os dados básicos para o cadastro e serve como 
    /// base (ForeignKey) para o cadastro de Transações.
    /// </summary>
    public class Pessoa
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Nome { get; set; } = string.Empty;

        [Required]
        public int Idade { get; set; }

        // Propriedade de navegação para relacionamento 1:N
        public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
    }
}
