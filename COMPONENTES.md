# 📦 Documentação de Componentes

Guia detalhado de todos os componentes do projeto.

## 🎨 Layout Components

### Navigation
**Localização**: `src/components/layout/Navigation.jsx`

**Descrição**: Barra de navegação principal com menu responsivo e dropdown de sistemas.

**Props**:
```typescript
{
  isScrolled: boolean;           // Indica se a página foi scrollada
  activeSection: string;         // Seção ativa no momento
  scrollToSection: (id: string) => void;  // Função para navegar
  isMenuOpen: boolean;           // Estado do menu mobile
  setIsMenuOpen: (open: boolean) => void; // Toggle menu mobile
  isSistemasOpen: boolean;       // Estado do dropdown sistemas
  setIsSistemasOpen: (open: boolean) => void; // Toggle dropdown
}
```

**Uso**:
```jsx
<Navigation
  isScrolled={isScrolled}
  activeSection={activeSection}
  scrollToSection={scrollToSection}
  isMenuOpen={isMenuOpen}
  setIsMenuOpen={setIsMenuOpen}
  isSistemasOpen={isSistemasOpen}
  setIsSistemasOpen={setIsSistemasOpen}
/>
```

**Features**:
- Menu desktop horizontal
- Menu mobile com hamburger
- Dropdown de sistemas
- Botão de vagas
- Scroll spy (highlight seção ativa)
- Responsivo

---

### Footer
**Localização**: `src/components/layout/Footer.jsx`

**Descrição**: Rodapé da aplicação com links e informações.

**Props**: Nenhuma

**Uso**:
```jsx
<Footer />
```

**Features**:
- Logo da empresa
- Links de serviços
- Links do grupo
- Acesso rápido
- Copyright

---

## 📄 Section Components

### HeroSection
**Localização**: `src/components/sections/HeroSection.jsx`

**Descrição**: Seção principal (hero) da landing page.

**Props**:
```typescript
{
  scrollToSection: (id: string) => void;  // Função para navegar
}
```

**Uso**:
```jsx
<HeroSection scrollToSection={scrollToSection} />
```

**Features**:
- Background gradiente
- Título animado
- CTAs principais
- Ícone de scroll

---

### GroupSection
**Localização**: `src/components/sections/GroupSection.jsx`

**Descrição**: Apresentação das empresas do grupo.

**Props**: Nenhuma (usa dados de `constants/data.js`)

**Uso**:
```jsx
<GroupSection />
```

**Features**:
- Título e descrição
- Carrossel de empresas
- Dados dinâmicos

---

### ServicesSection
**Localização**: `src/components/sections/ServicesSection.jsx`

**Descrição**: Grid de serviços oferecidos.

**Props**: Nenhuma (usa dados de `constants/data.js`)

**Uso**:
```jsx
<ServicesSection />
```

**Features**:
- Grid responsivo 2 colunas
- Cards com ícones
- Lista de features
- Hover effects

---

### EnvironmentSection
**Localização**: `src/components/sections/EnvironmentSection.jsx`

**Descrição**: Seção sobre compromisso ambiental.

**Props**: Nenhuma (usa dados de `constants/data.js`)

**Uso**:
```jsx
<EnvironmentSection />
```

**Features**:
- Background gradiente
- Estatísticas da empresa
- Ícone ilustrativo
- Layout 2 colunas

---

### PeopleCultureSection
**Localização**: `src/components/sections/PeopleCultureSection.jsx`

**Descrição**: Seção sobre pessoas e cultura da empresa.

**Props**: Nenhuma (usa dados de `constants/data.js`)

**Uso**:
```jsx
<PeopleCultureSection />
```

**Features**:
- Grid 3 colunas
- Cards com ícones
- Botão de vagas
- Hover effects

---

### ContactSection
**Localização**: `src/components/sections/ContactSection.jsx`

**Descrição**: Formulário de contato e informações.

**Props**: Nenhuma (usa dados de `constants/data.js`)

**Uso**:
```jsx
<ContactSection />
```

**Features**:
- Informações de contato
- Formulário interativo
- Validação básica
- Layout 2 colunas

---

## 🔄 Common Components

### SustainableSection
**Localização**: `src/components/common/SustainableSection.jsx`

**Descrição**: Texto destacado "SUSTENTABILIDADE".

**Props**: Nenhuma

**Uso**:
```jsx
<SustainableSection />
```

**Features**:
- Estilo customizado
- Cor verde destacada

---

### CompaniesCarouselContinuous
**Localização**: `src/components/common/CompaniesCarouselContinuous.jsx`

**Descrição**: Carrossel infinito de empresas.

**Props**:
```typescript
{
  companies: Array<{
    name: string;
    sector: string;
    color: string;
    logo: string;
  }>;
}
```

**Uso**:
```jsx
<CompaniesCarouselContinuous companies={companies} />
```

**Features**:
- Animação contínua
- Pausa ao hover
- Duplicação automática
- Responsivo

---

### ComunicadosPage
**Localização**: `src/components/common/ComunicadosPage.jsx`

**Descrição**: Seção de comunicados.

**Props**: Nenhuma

**Uso**:
```jsx
<ComunicadosPage />
```

**Features**:
- Título centralizado
- Preparado para listar comunicados

---

## 📱 Pages

### LocarLanding
**Localização**: `src/pages/LocarLanding.jsx`

**Descrição**: Página principal (home) da aplicação.

**Props**: Nenhuma

**Uso**:
```jsx
// Em App.tsx
<Route path="/" element={<LocarLanding />} />
```

**Features**:
- Compõe todas as seções
- Gerencia hooks globais
- Layout completo

---

### SistemasPage
**Localização**: `src/pages/SistemasPage.jsx`

**Descrição**: Página listando sistemas disponíveis.

**Props**: Nenhuma (usa dados de `constants/data.js`)

**Uso**:
```jsx
// Em App.tsx
<Route path="/sistemas" element={<SistemasPage />} />
```

**Features**:
- Grid de sistemas
- Links externos
- Cards clicáveis

---

## 🪝 Hooks

### useScroll
**Localização**: `src/hooks/useScroll.js`

**Descrição**: Hook para gerenciar scroll e navegação.

**Retorno**:
```typescript
{
  isScrolled: boolean;           // true se scrollY > 50
  activeSection: string;         // ID da seção ativa
  setActiveSection: (id: string) => void;
  scrollToSection: (id: string) => void;  // Scroll suave
}
```

**Uso**:
```jsx
const { isScrolled, activeSection, scrollToSection } = useScroll();
```

---

### useMenu
**Localização**: `src/hooks/useMenu.js`

**Descrição**: Hook para gerenciar estado de menus.

**Retorno**:
```typescript
{
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  closeMenu: () => void;
  isSistemasOpen: boolean;
  setIsSistemasOpen: (open: boolean) => void;
  toggleSistemas: () => void;
  closeSistemas: () => void;
}
```

**Uso**:
```jsx
const {
  isMenuOpen,
  toggleMenu,
  isSistemasOpen,
  toggleSistemas
} = useMenu();
```

---

## 📊 Constants

### data.js
**Localização**: `src/constants/data.js`

**Exports**:

```javascript
// Empresas do grupo
export const companies = Array<Company>

// Sistemas disponíveis
export const sistemas = Array<Sistema>

// Serviços oferecidos
export const services = Array<Service>

// Itens do menu
export const menuItems = Array<string>

// Estatísticas
export const stats = Array<Stat>

// Informações de contato
export const contactInfo = {
  phone: string,
  email: string,
  address: string
}

// Links externos
export const links = {
  vagas: string,
  sistema: string
}
```

**Uso**:
```jsx
import { companies, services, contactInfo } from '../constants/data';
```

---

## 🎨 Guia de Estilo

### Padrões de Componentes

```jsx
// Template básico
import React from "react";

const ComponentName = ({ prop1, prop2 }) => {
  return (
    <section id="id-da-secao" className="py-20">
      {/* Conteúdo */}
    </section>
  );
};

export default ComponentName;
```

### Classes Tailwind Comuns

```css
/* Containers */
.max-w-7xl mx-auto px-4 sm:px-6 lg:px-8

/* Seções */
.py-20 (padding vertical)
.bg-gray-50 (background)

/* Títulos */
.text-4xl md:text-5xl font-bold

/* Cards */
.rounded-2xl p-8 shadow-lg hover:shadow-xl

/* Botões */
.px-8 py-4 bg-gradient-to-r from-green-600 to-green-700
.rounded-xl hover:from-green-700 hover:to-green-800
.transition-all transform hover:scale-105
```

### Cores

```javascript
Verde Principal: #038242
Verde Escuro: #0e8344  
Verde Claro: #c3cd86
Verde Médio: text-green-600
Background: bg-gray-50
```

---

## 🔧 Customização

### Adicionar Nova Seção

1. Criar componente em `src/components/sections/`:
```jsx
// NovaSec ao.jsx
import React from "react";

const NovaSecao = () => {
  return (
    <section id="nova-secao" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6">
          Título
        </h2>
        {/* Conteúdo */}
      </div>
    </section>
  );
};

export default NovaSecao;
```

2. Importar em `LocarLanding.jsx`:
```jsx
import NovaSecao from "../components/sections/NovaSecao";

// No JSX
<NovaSecao />
```

3. Adicionar ao menu (opcional):
```javascript
// constants/data.js
export const menuItems = [
  ...menuItems,
  "nova-secao"
];
```

---

## 📚 Referências

- [React Docs](https://react.dev)
- [Tailwind Docs](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [React Router](https://reactrouter.com)
