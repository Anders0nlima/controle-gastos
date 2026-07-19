/**
 * Interfaces TypeScript que espelham os DTOs do back-end.
 * Centraliza todos os tipos da aplicação para manter consistência.
 */

// TODO: Será implementado na Fase 4 (Frontend)
export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface CriarPessoaDto {
  nome: string;
  idade: number;
}

export const TipoTransacao = {
  Despesa: 0,
  Receita: 1
} as const;

export type TipoTransacao = typeof TipoTransacao[keyof typeof TipoTransacao];

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
  nomePessoa?: string;
}

export interface CriarTransacaoDto {
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
}

export interface PessoaTotais {
  nomePessoa: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotaisGeral {
  pessoas: PessoaTotais[];
  totalGeralReceitas: number;
  totalGeralDespesas: number;
  saldoGeral: number;
}
