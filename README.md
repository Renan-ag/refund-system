# Sistema de Reembolso (Frontend)

Este é o frontend para o Sistema de Reembolso, uma aplicação web desenvolvida com React e TypeScript que permite aos usuários solicitar e gerenciar reembolsos de despesas de forma simples e eficiente.

## ✨ Funcionalidades

- **Criação de Solicitações:** Adicione novas solicitações de reembolso com título, valor e categoria.
- **Upload de Comprovantes:** Anexe um arquivo de comprovante (PDF, JPG, PNG) a cada solicitação, com validação de tipo e tamanho.
- **Listagem e Busca:** Visualize todas as suas solicitações em uma lista e utilize a busca para encontrar um reembolso específico.
- **Exclusão de Solicitações:** Remova solicitações de reembolso com um diálogo de confirmação.
- **Design Responsivo:** Interface moderna e adaptável para diferentes tamanhos de tela.

## 🚀 Tecnologias Utilizadas

- **React** (com Vite)
- **TypeScript**
- **Tailwind CSS** para estilização
- **React Hook Form** para gerenciamento de formulários
- **Zod** para validação de schemas
- **TanStack Query (React Query)** para data fetching e gerenciamento de estado do servidor
- **React Router** para roteamento
- **pnpm** como gerenciador de pacotes

---

## 🔌 API Backend

Este projeto frontend consome uma API backend para todas as suas operações. A API correspondente, desenvolvida pela Rocketseat, está disponível no repositório:
[**rocketseat-education/refund-api**](https://github.com/rocketseat-education/refund-api).

**É fundamental que a API esteja em execução localmente para que o frontend funcione corretamente.** Siga as instruções de instalação e execução no `README.md` do repositório da API antes de iniciar este projeto.

---

## ⚙️ Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:
- [Node.js](https://nodejs.org/en/) (versão LTS recomendada)
- [pnpm](https://pnpm.io/installation)

## 🚀 Rodando o Projeto

1. **Clone este repositório** (ou o repositório principal que contém este projeto).

2. **Navegue até a pasta do frontend:**
   ```bash
   cd refund-system
   ```

3. **Instale as dependências:**
   ```bash
   pnpm install
   ```

4. **Configure as variáveis de ambiente:**
   - Crie um arquivo `.env` na raiz do projeto (`refund-system`).
   - Adicione a seguinte variável, apontando para o endereço onde a API backend está rodando:

   ```.env
   VITE_API_URL=http://localhost:3333
   ```

5. **Inicie o servidor de desenvolvimento:**
   ```bash
   pnpm run dev
   ```

6. Abra [http://localhost:5173](http://localhost:5173) (ou a porta indicada no seu terminal) para ver o projeto em execução.