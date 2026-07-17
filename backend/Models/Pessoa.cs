using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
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
