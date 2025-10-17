# Projeto Locar - React

Projeto refatorado para melhor manutenibilidade e organização do código.

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── layout/           # Componentes de layout (Header, Footer, Navigation)
│   │   ├── Navigation.jsx
│   │   └── Footer.jsx
│   ├── sections/         # Seções da landing page
│   │   ├── HeroSection.jsx
│   │   ├── GroupSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── EnvironmentSection.jsx
│   │   ├── PeopleCultureSection.jsx
│   │   └── ContactSection.jsx
│   └── common/           # Componentes reutilizáveis
│       ├── SustainableSection.jsx
│       ├── CompaniesCarouselContinuous.jsx
│       └── ComunicadosPage.jsx
├── pages/                # Páginas completas
│   ├── LocarLanding.jsx
│   └── SistemasPage.jsx
├── hooks/                # Custom hooks
│   ├── useScroll.js
│   └── useMenu.js
├── constants/            # Dados estáticos e configurações
│   └── data.js
├── styles/               # Arquivos CSS
│   ├── app.css
│   └── index.css
└── App.tsx               # Componente principal com rotas
```

## 🎯 Benefícios da Refatoração

### 1. **Separação de Responsabilidades**
- Cada componente tem uma única responsabilidade
- Facilita encontrar e modificar funcionalidades específicas

### 2. **Reutilização de Código**
- Componentes comuns podem ser usados em múltiplas páginas
- Hooks customizados centralizam lógica reutilizável

### 3. **Manutenção Simplificada**
- Mudanças em seções específicas não afetam outras partes
- Código mais limpo e fácil de entender

### 4. **Escalabilidade**
- Fácil adicionar novas seções ou páginas
- Estrutura organizada para crescimento do projeto

### 5. **Dados Centralizados**
- Todas as informações estáticas em um único lugar
- Fácil atualizar conteúdo sem mexer no código dos componentes

## 📦 Componentes

### Layout
- **Navigation**: Barra de navegação com menu responsivo
- **Footer**: Rodapé com informações da empresa

### Sections (Seções da Landing Page)
- **HeroSection**: Seção principal com call-to-action
- **GroupSection**: Apresentação do grupo de empresas
- **ServicesSection**: Lista de serviços oferecidos
- **EnvironmentSection**: Compromisso ambiental e estatísticas
- **PeopleCultureSection**: Cultura e equipe da empresa
- **ContactSection**: Formulário de contato

### Common (Componentes Reutilizáveis)
- **SustainableSection**: Texto animado de sustentabilidade
- **CompaniesCarouselContinuous**: Carrossel de empresas
- **ComunicadosPage**: Página de comunicados

## 🔧 Hooks Customizados

### useScroll
Gerencia o estado de scroll da página e navegação entre seções.

```javascript
const { isScrolled, activeSection, scrollToSection } = useScroll();
```

### useMenu
Gerencia o estado de menus (mobile e dropdowns).

```javascript
const { isMenuOpen, toggleMenu, isSistemasOpen, toggleSistemas } = useMenu();
```

## 📊 Dados Estáticos

Todos os dados estáticos estão centralizados em `src/constants/data.js`:
- `companies`: Lista de empresas do grupo
- `sistemas`: Sistemas disponíveis
- `services`: Serviços oferecidos
- `menuItems`: Itens do menu de navegação
- `stats`: Estatísticas da empresa
- `contactInfo`: Informações de contato
- `links`: Links externos

## 🚀 Como Usar

### Adicionar uma Nova Seção
1. Crie um novo componente em `src/components/sections/`
2. Importe e adicione no `LocarLanding.jsx`
3. Adicione o ID da seção em `menuItems` se necessário

### Modificar Conteúdo
1. Para textos e dados: edite `src/constants/data.js`
2. Para layout: edite o componente específico em `src/components/`

### Adicionar Nova Página
1. Crie o componente em `src/pages/`
2. Adicione a rota em `src/App.tsx`

## 🎨 Estilos

- **Tailwind CSS**: Framework principal de estilos
- **app.css**: Estilos customizados e animações
- **index.css**: Configurações globais do Tailwind

## 📝 Convenções

- Use JSX para componentes React
- Mantenha componentes pequenos e focados
- Extraia lógica complexa para hooks customizados
- Centralize dados estáticos em constants
- Use nomes descritivos para componentes e funções

## 🔄 Migração do Código Antigo

Se você tinha o componente `LocarLanding` monolítico:
1. Substitua pelo novo `src/pages/LocarLanding.jsx`
2. Verifique os imports no `App.tsx`
3. Mova arquivos CSS para `src/styles/`

## 🛠️ Tecnologias

- React
- React Router DOM
- Tailwind CSS
- Lucide React (ícones)

## 📚 Próximos Passos

- [ ] Adicionar testes unitários
- [ ] Implementar validação de formulários
- [ ] Adicionar internacionalização (i18n)
- [ ] Implementar carregamento lazy de componentes
- [ ] Adicionar gerenciamento de estado global (se necessário)
