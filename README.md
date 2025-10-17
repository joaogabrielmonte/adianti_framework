# Locar Website - Projeto Refatorado

Este projeto foi refatorado para melhorar a manutenibilidade, escalabilidade e organização do código.

## 🏗️ Nova Estrutura do Projeto

```
src/
├── components/
│   ├── ui/                     # Componentes reutilizáveis de interface
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Textarea.tsx
│   ├── layout/                 # Componentes de layout
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── sections/               # Seções da página principal
│   │   ├── HeroSection.tsx
│   │   ├── GroupSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── EnvironmentSection.tsx
│   │   ├── PeopleCultureSection.tsx
│   │   └── ContactSection.tsx
│   ├── LocarLanding.tsx        # Componente principal da landing page
│   ├── SistemasPage.tsx        # Página de sistemas
│   ├── ComunicadosPage.tsx     # Componente de comunicados
│   ├── CompaniesCarouselContinuous.tsx
│   └── SustainableSection.tsx
├── hooks/                      # Hooks customizados
│   ├── useScrollSpy.ts         # Hook para scroll spy e navegação
│   ├── useToggle.ts           # Hook para estados booleanos
│   └── useForm.ts             # Hook para gerenciamento de formulários
├── constants/                  # Constantes e dados estáticos
│   ├── companies.ts           # Dados das empresas do grupo
│   ├── sistemas.ts            # Informações dos sistemas
│   ├── services.tsx           # Dados dos serviços
│   ├── navigation.ts          # Itens de navegação e links
│   └── contact.ts             # Informações de contato
├── types/                     # Definições de tipos TypeScript
│   └── index.ts
├── styles/                    # Estilos globais e utilitários
│   └── index.css
├── utils/                     # Funções utilitárias
│   └── cn.ts                  # Utilitário para classes CSS
├── App.tsx                    # Componente raiz da aplicação
└── main.tsx                   # Ponto de entrada da aplicação
```

## 🚀 Melhorias Implementadas

### 1. **Separação de Responsabilidades**
- **Componentes UI**: Componentes reutilizáveis como `Button`, `Input`, `Textarea`
- **Layout**: Navegação e footer separados
- **Seções**: Cada seção da landing page em seu próprio componente
- **Hooks**: Lógica reutilizável extraída para hooks customizados

### 2. **Gerenciamento de Estado**
- `useScrollSpy`: Gerencia scroll e navegação entre seções
- `useToggle`: Simplifica estados booleanos (menus, dropdowns)
- `useForm`: Gerenciamento completo de formulários

### 3. **Tipagem TypeScript**
- Interfaces bem definidas para todos os dados
- Tipos para seções, empresas, sistemas e formulários
- Melhor IntelliSense e detecção de erros

### 4. **Organização de Dados**
- Constantes centralizadas por categoria
- Fácil manutenção e atualização de conteúdo
- Separação clara entre dados e apresentação

### 5. **Sistema de Design**
- Componentes UI consistentes
- Classes CSS utilitárias
- Cores e estilos padronizados via Tailwind

## 📦 Instalação e Uso

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 🛠️ Tecnologias Utilizadas

- **React 18** com TypeScript
- **Vite** como bundler
- **Tailwind CSS** para estilização
- **React Router** para navegação
- **Lucide React** para ícones

## 📁 Estrutura de Arquivos Detalhada

### Componentes UI (`src/components/ui/`)
Componentes reutilizáveis que seguem um padrão consistente:
- Props tipadas
- Variantes de estilo
- Suporte a className personalizada
- Estados de erro e loading

### Hooks (`src/hooks/`)
- **useScrollSpy**: Detecta seção ativa e gerencia scroll suave
- **useToggle**: Simplifica estados booleanos com métodos úteis
- **useForm**: Gerenciamento completo de formulários com validação

### Constantes (`src/constants/`)
Dados organizados por categoria para fácil manutenção:
- Empresas do grupo
- Sistemas disponíveis
- Serviços oferecidos
- Links de navegação
- Informações de contato

### Tipos (`src/types/`)
Definições TypeScript para:
- Interfaces de dados
- Props de componentes
- Estados da aplicação
- Tipos utilitários

## 🎯 Benefícios da Refatoração

1. **Manutenibilidade**: Código organizado e fácil de encontrar
2. **Reutilização**: Componentes e hooks reutilizáveis
3. **Escalabilidade**: Estrutura preparada para crescimento
4. **Tipagem**: Menos bugs e melhor DX com TypeScript
5. **Performance**: Componentes otimizados e lazy loading
6. **Testabilidade**: Componentes isolados facilitam testes

## 🔧 Próximos Passos Sugeridos

1. **Testes**: Implementar testes unitários e de integração
2. **Storybook**: Documentar componentes UI
3. **Lazy Loading**: Implementar carregamento sob demanda
4. **PWA**: Transformar em Progressive Web App
5. **CMS**: Integrar com sistema de gerenciamento de conteúdo
6. **Analytics**: Adicionar tracking de eventos
7. **SEO**: Otimizar para motores de busca

## 📝 Convenções de Código

- **Componentes**: PascalCase (ex: `HeroSection.tsx`)
- **Hooks**: camelCase iniciando com "use" (ex: `useScrollSpy.ts`)
- **Constantes**: camelCase para variáveis, UPPER_CASE para valores fixos
- **Tipos**: PascalCase para interfaces (ex: `Company`)
- **Arquivos**: kebab-case quando necessário

## 🤝 Contribuição

Para contribuir com o projeto:
1. Siga as convenções estabelecidas
2. Mantenha a tipagem TypeScript
3. Documente novos componentes
4. Teste suas alterações
5. Mantenha a consistência visual