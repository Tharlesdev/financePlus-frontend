# FinancePlus Frontend 💰

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

O **FinancePlus** é uma aplicação web moderna para gestão financeira pessoal. Desenvolvida com foco em performance e experiência do usuário, permite o controle de receitas e despesas com visualização de dados intuitiva através de gráficos e insights automáticos.

---

## 🚀 Funcionalidades

- **Dashboard Interativo**: Visão geral de saldo, receitas e despesas.
- **Gráficos e Insights**:
  - Visualização de gastos mensais com gráficos de barras.
  - Análise de tendências (comparação com o mês anterior).
  - Identificação automática do mês com maior gasto.
- **Gestão de Transações**:
  - Adicionar novas receitas e despesas.
  - Listagem completa com histórico.
- **Modo Offline/Local**:
  - Utiliza **LocalStorage** para persistência de dados (simulando uma API).
  - Os dados não são perdidos ao recarregar a página.
- **Design Responsivo**: Interface adaptável para diferentes tamanhos de tela.

## 🛠️ Tecnologias Utilizadas

- **Core**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Gráficos**: [Recharts](https://recharts.org/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Gerenciamento de Estado**: Context API (React)

## 📦 Como Rodar o Projeto

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/Tharlesdev/financePlus-frontend.git
cd financePlus-frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Crie o arquivo de variáveis de ambiente:
```bash
cp .env.example .env
```

4. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

O projeto estará rodando em `http://localhost:5173`.

## 📂 Estrutura do Projeto

```
src/
├── components/      # Componentes reutilizáveis (Layout, Sidebar, etc.)
├── contexts/        # Gerenciamento de estado global (AuthContext)
├── pages/           # Páginas da aplicação (Dashboard, Transactions, Login)
├── services/        # Integração com API (inclui Mock Data persistence)
├── types/           # Definições de tipos TypeScript
└── assets/          # Imagens e recursos estáticos
```

## 📝 Próximos Passos

- [ ] Integração com Backend Real (API REST).
- [ ] Funcionalidade de edição e exclusão de transações.
- [ ] Filtros avançados por data e categoria.
- [ ] Modo escuro/claro (Dark Mode).

## 📄 Licença

Este projeto é desenvolvido para fins de estudo e portfólio.

---
Desenvolvido por [Tharles de Freitas](https://github.com/Tharlesdev)
