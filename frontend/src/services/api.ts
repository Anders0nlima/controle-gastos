/**
 * Configuração do Axios para comunicação com a API back-end.
 * Centraliza a baseURL e configurações de headers.
 */

// TODO: Será implementado na Fase 4 (Frontend)
import axios from 'axios';
import type {
  Pessoa,
  CriarPessoaDto,
  Transacao,
  CriarTransacaoDto,
  TotaisGeral
} from '../types';

const api = axios.create({
  baseURL: 'http://localhost:5212/api',
});

// === Pessoas ===
export const getPessoas = async (): Promise<Pessoa[]> => {
  const response = await api.get('/pessoas');
  return response.data;
};

export const criarPessoa = async (data: CriarPessoaDto): Promise<Pessoa> => {
  const response = await api.post('/pessoas', data);
  return response.data;
};

export const excluirPessoa = async (id: number): Promise<void> => {
  await api.delete(`/pessoas/${id}`);
};

// === Transações ===
export const getTransacoes = async (): Promise<Transacao[]> => {
  const response = await api.get('/transacoes');
  return response.data;
};

export const criarTransacao = async (data: CriarTransacaoDto): Promise<Transacao> => {
  const response = await api.post('/transacoes', data);
  return response.data;
};

// === Totais ===
export const getTotais = async (): Promise<TotaisGeral> => {
  const response = await api.get('/totais');
  return response.data;
};

export default api;
