# Lista de Tarefas

Aplicação de lista de tarefas desenvolvida com **React**, utilizando componentes modulares e CSS Modules.

## Funcionalidades

- ✅ Adicionar tarefas (via botão ou tecla `Enter`)
- ✏️ Editar texto e cor de qualquer tarefa
- 🗑️ Excluir tarefas individualmente
- 🎨 Personalizar cor de cada tarefa (7 opções)
- 🔍 Filtrar por: Todas / Pendentes / Concluídas
- 📊 Contador com total, concluídas e % de progresso
- 💾 Dados salvos automaticamente no `localStorage`
- 🧹 Limpar todas as tarefas concluídas de uma vez

## Estrutura de Arquivos

```
src/
├── components/
│   ├── AddTask.js / .module.css       # Formulário de criação
│   ├── TaskList.js / .module.css      # Lista de tarefas
│   ├── TaskItem.js / .module.css      # Item individual (com edição inline)
│   ├── ColorPicker.js / .module.css   # Seletor de cores
│   ├── FilterBar.js / .module.css     # Botões de filtro
│   └── TaskCounter.js / .module.css   # Cards de métricas
├── hooks/
│   └── useLocalStorage.js             # Hook para persistência
├── constants/
│   └── colors.js                      # Paleta de cores disponíveis
├── App.js                             # Componente raiz
├── App.module.css
├── index.js
└── index.css
```

## Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm start

# Gerar build de produção
npm run build
```

## Tecnologias

- React 18
- CSS Modules
- localStorage (persistência de dados)
