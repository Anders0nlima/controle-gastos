# Sistema de Controle de Gastos Residenciais

Este é um sistema full-stack desenvolvido para controlar despesas e receitas residenciais, permitindo o gerenciamento de pessoas, o registro de transações financeiras e a consulta de totais e saldos.

## Tecnologias Utilizadas

- **Back-end:** .NET 8 (C#) com ASP.NET Core Web API
- **Banco de Dados:** SQLite (via Entity Framework Core, abordagem Code-First)
- **Front-end:** React com TypeScript, empacotado via Vite
- **Estilização:** Vanilla CSS (Layout responsivo com design moderno e premium)

## Funcionalidades e Regras de Negócio Implementadas

1. **Gestão de Pessoas:**
   - Criação de novas pessoas informando `Nome` e `Idade`.
   - Listagem de todas as pessoas.
   - Exclusão de uma pessoa (exclui em cascata todas as suas transações).

2. **Gestão de Transações:**
   - Registro de transações vinculadas a uma pessoa, informando `Descrição`, `Valor` e `Tipo` (Receita ou Despesa).
   - **Regra de Negócio:** Pessoas menores de 18 anos só podem cadastrar *Despesas*. O sistema valida isso tanto no Front-end (desabilitando e exibindo aviso) quanto no Back-end (retornando erro 400).
   - Listagem com identificação visual clara do tipo (Receita/Despesa).

3. **Consulta de Totais (Dashboard):**
   - Apresenta o Total de Receitas, Total de Despesas e o Saldo Geral.
   - Apresenta os mesmos totalizadores e saldos agrupados e calculados por pessoa.

## Arquitetura do Back-end

O Back-end foi implementado seguindo o padrão **Clean Architecture** (Simplificado):
- **Models:** Entidades que representam as tabelas no banco (`Pessoa` e `Transacao`).
- **Data (AppDbContext):** Configuração do Entity Framework e regras de Fluent API (ex: OnDelete Cascade).
- **DTOs (Data Transfer Objects):** Objetos utilizados para separar a entrada/saída das entidades do banco de dados, utilizando *Data Annotations* para validação.
- **Services:** Concentra a lógica de negócio (ex: Validação de menor de idade). Utiliza LINQ para calcular totais.
- **Controllers:** Camada de apresentação da API, responsável apenas por receber as requisições HTTP, delegar aos *Services* e devolver o status HTTP apropriado.

## Como Rodar o Projeto Localmente

### Pré-requisitos
- .NET 8 SDK instalado
- Node.js (v18+) e NPM instalados

### 1. Rodando o Back-end
Abra um terminal na pasta `backend`:
```bash
cd backend
dotnet build
dotnet run
```
A API ficará disponível em `http://localhost:5212`.
*(Nota: O banco de dados SQLite `app.db` é criado automaticamente pela migration. Caso precise aplicar as migrations, execute `dotnet ef database update`)*.

### 2. Rodando o Front-end
Abra um novo terminal na pasta `frontend`:
```bash
cd frontend
npm install
npm run dev
```
O Vite iniciará o servidor de desenvolvimento (geralmente em `http://localhost:5173`).

---

**Desenvolvido com foco na separação de responsabilidades, código limpo e com comentários explicativos abordando o funcionamento das lógicas.**
