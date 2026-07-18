namespace backend.DTOs
{
    public class PessoaTotaisDto
    {
        public string NomePessoa { get; set; } = string.Empty;
        public decimal TotalReceitas { get; set; }
        public decimal TotalDespesas { get; set; }
        public decimal Saldo { get; set; }
    }

    public class TotaisGeralDto
    {
        public List<PessoaTotaisDto> Pessoas { get; set; } = new();
        public decimal TotalGeralReceitas { get; set; }
        public decimal TotalGeralDespesas { get; set; }
        public decimal SaldoGeral { get; set; }
    }
}
