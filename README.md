# Fluxo — App de Finanças Pessoais

Projeto React + JavaScript com CSS Modules para controle financeiro pessoal.

## 🚀 Como rodar

```bash
npm install
npm run dev
```

## 🗂️ Estrutura

```
src/
├── context/
│   └── FinanceContext.jsx     # Estado global (transações, meta, totais)
├── components/
│   ├── Sidebar.jsx            # Navegação lateral
│   ├── Sidebar.module.css
│   ├── AddTransaction.jsx     # Modal para adicionar transação
│   └── AddTransaction.module.css
├── pages/
│   ├── Dashboard.jsx          # Visão geral, saldo, categorias
│   ├── Dashboard.module.css
│   ├── Transactions.jsx       # Histórico mensal com filtros
│   ├── Transactions.module.css
│   ├── Goal.jsx               # Meta de economia
│   └── Goal.module.css
├── App.jsx                    # Rotas
├── main.jsx                   # Entry point
└── index.css                  # Estilos globais + Google Fonts
```

## 🔧 Tecnologias

- **React 18** com Hooks
- **React Router DOM v6**
- **CSS Modules**
- **Vite**
- Persistência via **localStorage**

## 💡 Funcionalidades

| Feature | Descrição |
|---|---|
| Visão Geral | Saldo, receitas, despesas, transações recentes e categorias |
| Transações | Histórico mensal, filtros por tipo e mês, excluir registros |
| Nova transação | Modal com tipo (receita/despesa), valor, categoria e data |
| Meta de economia | Progresso visual, editar meta, status automático |
| Persistência | Dados salvos no `localStorage` |
