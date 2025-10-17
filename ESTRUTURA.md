# Documentação da Estrutura do Projeto

## 📂 Visão Geral da Arquitetura

Este documento descreve a organização e arquitetura do projeto React refatorado.

## 🏗️ Princípios de Arquitetura

### 1. Componentização
Cada parte da interface é um componente independente e reutilizável.

### 2. Separação de Camadas
```
Apresentação (Components) → Lógica (Hooks) → Dados (Constants)
```

### 3. Single Responsibility
Cada componente/hook tem uma única responsabilidade.

## 📁 Detalhamento da Estrutura

### `/src/components/`

#### `/layout/` - Componentes de Estrutura
Componentes que formam a estrutura base da aplicação:

- **Navigation.jsx**: Barra de navegação principal
  - Menu desktop e mobile
  - Dropdown de sistemas
  - Botões de ação (Vagas)
  - Responsivo

- **Footer.jsx**: Rodapé da aplicação
  - Links institucionais
  - Informações de contato
  - Redes sociais
  - Copyright

#### `/sections/` - Seções da Página
Componentes que representam seções completas:

- **HeroSection.jsx**: Seção principal (acima da dobra)
  - Banner principal
  - Call-to-action
  - Animações

- **GroupSection.jsx**: Empresas do grupo
  - Carrossel de empresas
  - Descrições

- **ServicesSection.jsx**: Serviços oferecidos
  - Grid de serviços
  - Cards informativos

- **EnvironmentSection.jsx**: Compromisso ambiental
  - Estatísticas
  - Valores da empresa

- **PeopleCultureSection.jsx**: Cultura organizacional
  - Benefícios
  - Equipe
  - Link para vagas

- **ContactSection.jsx**: Formulário de contato
  - Informações de contato
  - Formulário interativo

#### `/common/` - Componentes Reutilizáveis
Componentes que podem ser usados em múltiplos contextos:

- **SustainableSection.jsx**: Texto com destaque
- **CompaniesCarouselContinuous.jsx**: Carrossel animado
- **ComunicadosPage.jsx**: Lista de comunicados

### `/src/pages/`
Páginas completas da aplicação:

- **LocarLanding.jsx**: Página principal (home)
  - Compõe todas as seções
  - Gerencia estado global da página

- **SistemasPage.jsx**: Página de sistemas
  - Lista de sistemas disponíveis
  - Links de acesso

### `/src/hooks/`
Hooks customizados para lógica reutilizável:

- **useScroll.js**: 
  ```javascript
  // Gerencia scroll e navegação
  - isScrolled: boolean (página scrollada?)
  - activeSection: string (seção ativa)
  - scrollToSection: function (navegar para seção)
  ```

- **useMenu.js**:
  ```javascript
  // Gerencia menus e dropdowns
  - isMenuOpen: boolean
  - toggleMenu: function
  - isSistemasOpen: boolean
  - toggleSistemas: function
  ```

### `/src/constants/`
Dados estáticos e configurações:

- **data.js**: Centralizador de dados
  ```javascript
  - companies: Array<Company>
  - sistemas: Array<Sistema>
  - services: Array<Service>
  - menuItems: Array<string>
  - stats: Array<Stat>
  - contactInfo: Object
  - links: Object
  ```

### `/src/styles/`
Arquivos de estilos:

- **index.css**: Configuração Tailwind + estilos globais
- **app.css**: Estilos customizados e animações

## 🔄 Fluxo de Dados

```
Constants (data.js)
    ↓
Components (props)
    ↓
Hooks (lógica)
    ↓
UI (renderização)
```

## 🎯 Padrões de Uso

### 1. Adicionando um Novo Serviço
```javascript
// src/constants/data.js
export const services = [
  ...
  {
    icon: "NomeDoIcone",
    title: "Título do Serviço",
    description: "Descrição...",
    features: ["Feature 1", "Feature 2"]
  }
]
```

### 2. Criando uma Nova Seção
```javascript
// src/components/sections/NovaSecao.jsx
import React from "react";

const NovaSecao = () => {
  return (
    <section id="nova-secao" className="py-20">
      {/* Conteúdo */}
    </section>
  );
};

export default NovaSecao;
```

### 3. Adicionando uma Nova Página
```javascript
// src/pages/NovaPagina.jsx
import React from "react";

const NovaPagina = () => {
  return (
    <div className="min-h-screen">
      {/* Conteúdo */}
    </div>
  );
};

export default NovaPagina;

// src/App.tsx
<Route path="/nova-pagina" element={<NovaPagina />} />
```

## 🎨 Sistema de Design

### Cores Principais
```css
Verde Principal: #038242
Verde Escuro: #0e8344
Verde Claro: #c3cd86
Cinza: #f9fafb (backgrounds)
```

### Espaçamentos
- Seções: `py-20` (5rem vertical)
- Cards: `p-8` (2rem)
- Gaps: `gap-8` (2rem)

### Tipografia
- Títulos: `text-4xl md:text-5xl font-bold`
- Subtítulos: `text-2xl font-bold`
- Corpo: `text-xl` ou `text-base`

## 🔧 Manutenção

### Quando Modificar Cada Arquivo

| Mudança | Arquivo | Localização |
|---------|---------|-------------|
| Texto/Conteúdo | `data.js` | `/constants/` |
| Layout de Seção | Componente específico | `/sections/` |
| Navegação | `Navigation.jsx` | `/layout/` |
| Nova Funcionalidade | Novo hook | `/hooks/` |
| Estilos Globais | `index.css` | `/styles/` |
| Animações | `app.css` | `/styles/` |

## 📊 Métricas de Qualidade

### Componentes
- ✅ Máximo 200 linhas por componente
- ✅ Props tipadas (TypeScript)
- ✅ Responsivo por padrão
- ✅ Acessível (ARIA labels)

### Hooks
- ✅ Um único propósito
- ✅ Retorno claro e documentado
- ✅ Sem side effects desnecessários

### Performance
- ✅ Lazy loading de rotas
- ✅ Otimização de imagens
- ✅ Memoização quando necessário

## 🚀 Próximas Melhorias

1. **TypeScript**: Migrar todos os arquivos .js para .ts/.tsx
2. **Testes**: Adicionar Jest + React Testing Library
3. **Storybook**: Documentação visual de componentes
4. **Performance**: Code splitting e lazy loading
5. **SEO**: Meta tags e sitemap
6. **Analytics**: Google Analytics / Hotjar
7. **Formulários**: Validação com React Hook Form
8. **Estado Global**: Context API ou Zustand (se necessário)
