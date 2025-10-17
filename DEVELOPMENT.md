# Guia de Desenvolvimento - Locar Website

## 🚀 Início Rápido

```bash
# Clone o repositório
git clone <repository-url>
cd locar-website

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env

# Inicie o servidor de desenvolvimento
npm run dev
```

## 🏗️ Arquitetura do Projeto

### Padrões Utilizados

1. **Component Composition**: Componentes pequenos e focados
2. **Custom Hooks**: Lógica reutilizável extraída
3. **Separation of Concerns**: Dados, lógica e apresentação separados
4. **TypeScript First**: Tipagem forte em todo o projeto

### Estrutura de Componentes

```
Component/
├── index.tsx          # Componente principal
├── Component.types.ts # Tipos específicos (se necessário)
└── Component.test.tsx # Testes (futuro)
```

## 📋 Convenções de Código

### Nomenclatura

- **Componentes**: `PascalCase` (ex: `HeroSection`)
- **Hooks**: `camelCase` com prefixo "use" (ex: `useScrollSpy`)
- **Constantes**: `camelCase` para objetos, `UPPER_CASE` para primitivos
- **Tipos**: `PascalCase` (ex: `Company`, `FormData`)
- **Arquivos**: `PascalCase` para componentes, `camelCase` para outros

### Estrutura de Componentes

```tsx
import React from 'react';
import { ComponentProps } from './Component.types'; // se necessário

interface ComponentProps {
  // Props do componente
}

export const Component: React.FC<ComponentProps> = ({
  prop1,
  prop2,
  ...props
}) => {
  // Hooks no topo
  // Estado local
  // Funções auxiliares
  // Handlers de eventos

  return (
    // JSX
  );
};

export default Component;
```

### Hooks Customizados

```tsx
import { useState, useCallback } from 'react';

export const useCustomHook = (initialValue: any) => {
  const [state, setState] = useState(initialValue);

  const handler = useCallback(() => {
    // Lógica
  }, []);

  return {
    state,
    handler,
  };
};
```

## 🎨 Sistema de Design

### Cores Principais

```css
/* Locar Brand Colors */
--locar-green: #038242
--locar-light-green: #c3cd86
--locar-dark-green: #0e8344

/* Tailwind Green Palette */
green-50 to green-900
```

### Componentes UI

Todos os componentes UI seguem o padrão:

```tsx
interface ComponentProps extends HTMLElementProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  // outras props específicas
}
```

### Espaçamento

- **Seções**: `py-20` (80px vertical)
- **Container**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Cards**: `p-6` ou `p-8`
- **Elementos**: Múltiplos de 4px (Tailwind spacing)

## 🔧 Utilitários e Helpers

### Função `cn()`

Utilitário para combinar classes CSS:

```tsx
import { cn } from '@/utils/cn';

<div className={cn(
  'base-classes',
  variant === 'primary' && 'primary-classes',
  className
)} />
```

### Hooks Disponíveis

1. **useScrollSpy**: Navegação e scroll spy
2. **useToggle**: Estados booleanos
3. **useForm**: Gerenciamento de formulários

## 📱 Responsividade

### Breakpoints Tailwind

```css
sm: 640px   /* Tablet pequeno */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop pequeno */
xl: 1280px  /* Desktop */
2xl: 1536px /* Desktop grande */
```

### Padrão Mobile-First

```tsx
<div className="
  text-sm          /* Mobile */
  sm:text-base     /* Tablet pequeno+ */
  md:text-lg       /* Tablet+ */
  lg:text-xl       /* Desktop+ */
" />
```

## 🧪 Testes (Futuro)

### Estrutura de Testes

```
src/
├── components/
│   └── Component/
│       ├── Component.tsx
│       └── Component.test.tsx
└── __tests__/
    ├── hooks/
    └── utils/
```

### Ferramentas Sugeridas

- **Vitest**: Test runner
- **Testing Library**: Testes de componentes
- **MSW**: Mock de APIs
- **Playwright**: Testes E2E

## 🚀 Deploy

### Build de Produção

```bash
npm run build
npm run preview  # Preview local da build
```

### Otimizações

1. **Code Splitting**: Automático via Vite
2. **Tree Shaking**: Remoção de código não utilizado
3. **Asset Optimization**: Compressão de imagens e assets
4. **Bundle Analysis**: `npm run build -- --analyze`

## 📊 Performance

### Métricas Importantes

- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **First Input Delay (FID)**: < 100ms

### Otimizações Implementadas

1. **Lazy Loading**: Componentes e imagens
2. **Code Splitting**: Por rotas
3. **Image Optimization**: WebP quando possível
4. **CSS Purging**: Tailwind remove classes não utilizadas

## 🔍 Debugging

### DevTools Úteis

1. **React DevTools**: Inspeção de componentes
2. **Vite DevTools**: Build e HMR
3. **Tailwind DevTools**: Classes CSS

### Logs de Desenvolvimento

```tsx
if (import.meta.env.DEV) {
  console.log('Debug info:', data);
}
```

## 📚 Recursos Adicionais

### Documentação

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Lucide Icons](https://lucide.dev/)

### Extensões VSCode Recomendadas

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

## 🤝 Contribuição

### Workflow

1. Crie uma branch feature: `git checkout -b feature/nova-funcionalidade`
2. Faça suas alterações seguindo as convenções
3. Teste localmente: `npm run dev`
4. Commit com mensagem descritiva
5. Abra um Pull Request

### Code Review

- [ ] Código segue as convenções estabelecidas
- [ ] Componentes são reutilizáveis quando possível
- [ ] TypeScript sem erros
- [ ] Responsividade testada
- [ ] Performance não foi impactada negativamente