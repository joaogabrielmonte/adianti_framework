# Locar Gestão de Resíduos - Landing Page

Este projeto foi refatorado para melhorar a manutenibilidade e organização do código React.

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/                    # Componentes de interface reutilizáveis
│   │   ├── Button.jsx
│   │   ├── Icon.jsx
│   │   ├── Input.jsx
│   │   ├── Textarea.jsx
│   │   └── SistemasDropdown.jsx
│   ├── layout/                # Componentes de layout
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── sections/              # Seções da página principal
│   │   ├── HeroSection.jsx
│   │   ├── GrupoSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── EnvironmentSection.jsx
│   │   ├── PeopleCultureSection.jsx
│   │   ├── ContactSection.jsx
│   │   └── SustainableSection.jsx
│   ├── forms/                 # Componentes de formulários
│   ├── LocarLanding.jsx       # Componente principal
│   ├── ComunicadosPage.jsx
│   └── SistemasPage.jsx
├── hooks/                     # Hooks customizados
│   ├── useScroll.js
│   ├── useNavigation.js
│   ├── useExternalLink.js
│   └── index.js
├── utils/                     # Utilitários
│   └── cn.js
├── constants/                 # Constantes e dados
│   ├── data.js
│   ├── theme.js
│   └── routes.js
├── styles/                    # Estilos CSS
│   ├── globals.css
│   ├── components.css
│   └── utilities.css
├── assets/                    # Recursos estáticos
│   ├── images/
│   └── icons/
├── contexts/                  # Contextos React
├── types/                     # Tipos TypeScript (se aplicável)
├── App.jsx
└── main.jsx
```

## 🚀 Como Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Executar em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Build para produção:**
   ```bash
   npm run build
   ```

## 🛠️ Melhorias Implementadas

### 1. **Separação de Responsabilidades**
- Componentes divididos por funcionalidade
- Hooks customizados para lógica reutilizável
- Constantes centralizadas

### 2. **Componentes Reutilizáveis**
- `Button`: Botão com múltiplas variantes
- `Icon`: Sistema de ícones unificado
- `Input` e `Textarea`: Campos de formulário padronizados

### 3. **Hooks Customizados**
- `useScroll`: Gerencia estado de scroll
- `useNavigation`: Controla navegação e menus
- `useExternalLink`: Gerencia links externos

### 4. **Organização de Estilos**
- CSS modular por componente
- Classes utilitárias customizadas
- Variáveis de tema centralizadas

### 5. **Estrutura de Dados**
- Dados centralizados em `constants/`
- Separação entre dados, tema e rotas
- Fácil manutenção e atualização

## 📝 Convenções de Código

### Nomenclatura
- Componentes: PascalCase (`Button.jsx`)
- Hooks: camelCase com prefixo `use` (`useScroll`)
- Constantes: UPPER_SNAKE_CASE (`PRIMARY_COLOR`)

### Estrutura de Componentes
```jsx
// 1. Imports
import React from 'react';
import { hook } from '../hooks';

// 2. Componente
const ComponentName = ({ prop1, prop2 }) => {
  // 3. Hooks
  const { data } = hook();
  
  // 4. Handlers
  const handleClick = () => {};
  
  // 5. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
};

// 6. Export
export default ComponentName;
```

## 🔧 Manutenção

### Adicionar Nova Seção
1. Criar componente em `src/components/sections/`
2. Adicionar rota em `src/constants/routes.js`
3. Importar e usar em `LocarLanding.jsx`

### Adicionar Novo Hook
1. Criar arquivo em `src/hooks/`
2. Exportar em `src/hooks/index.js`
3. Importar onde necessário

### Modificar Estilos
1. Editar arquivos em `src/styles/`
2. Usar classes do Tailwind quando possível
3. Adicionar classes customizadas em `utilities.css`

## 📦 Dependências Principais

- **React 18**: Biblioteca principal
- **React Router DOM**: Roteamento
- **Lucide React**: Ícones
- **Tailwind CSS**: Estilização
- **Vite**: Build tool

## 🎯 Próximos Passos

1. Implementar testes unitários
2. Adicionar TypeScript para tipagem
3. Implementar lazy loading para seções
4. Adicionar animações mais complexas
5. Otimizar performance com React.memo
6. Implementar PWA features