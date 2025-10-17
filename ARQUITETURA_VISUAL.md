# 🏛️ Arquitetura Visual do Projeto

## 📊 Diagrama da Estrutura

```
┌─────────────────────────────────────────────────────────────┐
│                         APP.TSX                              │
│                    (Gerenciador de Rotas)                    │
└────────────────┬────────────────┬───────────────────────────┘
                 │                │
        ┌────────▼────────┐  ┌───▼──────────┐
        │ LocarLanding    │  │ SistemasPage │
        │   (Página)      │  │   (Página)   │
        └────────┬────────┘  └──────────────┘
                 │
    ┌────────────┴─────────────┐
    │     Compõe Seções:       │
    └──────────────────────────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
┌───▼───┐   ┌───▼────┐   ┌──▼───┐
│Layout │   │Sections│   │Common│
└───┬───┘   └───┬────┘   └──┬───┘
    │           │            │
    │           │            │
┌───▼────────┐  │            │
│Navigation  │  │            │
│Footer      │  │            │
└────────────┘  │            │
                │            │
     ┌──────────┼────────────┴──────────┐
     │          │                        │
┌────▼────┐ ┌──▼──────┐ ┌──────────┐ ┌─▼─────────────┐
│Hero     │ │Group    │ │Services  │ │Sustainable    │
│Section  │ │Section  │ │Section   │ │Carousel       │
└─────────┘ └─────────┘ └──────────┘ │Comunicados    │
                                      └───────────────┘
            ┌─────────────────┐
            │Environment      │
            │PeopleCulture    │
            │Contact          │
            └─────────────────┘
```

## 🔄 Fluxo de Dados

```
┌──────────────┐
│ constants/   │
│   data.js    │◄─── Fonte única de verdade
└──────┬───────┘
       │
       │ exports
       │
       ▼
┌──────────────┐
│ Components   │
│   (Props)    │◄─── Recebem dados
└──────┬───────┘
       │
       │ render
       │
       ▼
┌──────────────┐
│   UI Final   │
│  (Browser)   │
└──────────────┘
```

## 🎯 Hierarquia de Componentes

```
App.tsx
│
├─ LocarLanding (Página)
│  │
│  ├─ Navigation (Layout)
│  │  ├─ useScroll() [hook]
│  │  ├─ useMenu() [hook]
│  │  └─ menuItems [data]
│  │
│  ├─ HeroSection (Section)
│  │  ├─ SustainableSection (Common)
│  │  └─ scrollToSection()
│  │
│  ├─ GroupSection (Section)
│  │  ├─ CompaniesCarousel (Common)
│  │  └─ companies [data]
│  │
│  ├─ ServicesSection (Section)
│  │  └─ services [data]
│  │
│  ├─ EnvironmentSection (Section)
│  │  └─ stats [data]
│  │
│  ├─ PeopleCultureSection (Section)
│  │  └─ links [data]
│  │
│  ├─ ComunicadosPage (Common)
│  │
│  ├─ ContactSection (Section)
│  │  └─ contactInfo [data]
│  │
│  └─ Footer (Layout)
│     └─ links [data]
│
└─ SistemasPage (Página)
   └─ sistemas [data]
```

## 🗂️ Organização por Responsabilidade

```
┌─────────────────────────────────────────────────┐
│                    CAMADA 1                     │
│                   Apresentação                   │
│  (components/layout, components/sections)       │
│  Responsabilidade: UI e Interação               │
└────────────┬────────────────────────────────────┘
             │ usa
             ▼
┌─────────────────────────────────────────────────┐
│                    CAMADA 2                     │
│                Lógica de Negócio                │
│                  (hooks/)                       │
│  Responsabilidade: Estado e Comportamento       │
└────────────┬────────────────────────────────────┘
             │ acessa
             ▼
┌─────────────────────────────────────────────────┐
│                    CAMADA 3                     │
│                     Dados                        │
│                (constants/)                     │
│  Responsabilidade: Fonte de Verdade             │
└─────────────────────────────────────────────────┘
```

## 📦 Anatomia de um Componente

```
┌───────────────────────────────────────────┐
│         ServicesSection.jsx               │
├───────────────────────────────────────────┤
│                                           │
│  1. Imports                               │
│     ├─ React                              │
│     ├─ Icons (lucide-react)               │
│     └─ Data (constants)                   │
│                                           │
│  2. Component Definition                  │
│     ├─ Props (se houver)                  │
│     ├─ State (useState)                   │
│     └─ Effects (useEffect)                │
│                                           │
│  3. Handlers                              │
│     └─ Event handlers                     │
│                                           │
│  4. Render                                │
│     ├─ JSX Structure                      │
│     ├─ Map através de dados               │
│     └─ Tailwind Classes                   │
│                                           │
│  5. Export                                │
│     └─ export default                     │
│                                           │
└───────────────────────────────────────────┘
```

## 🎨 Padrão de Design

### Atomic Design Adaptado

```
Páginas (Pages)
    ↓
Seções (Sections) - Organismos
    ↓
Layout (Layout) - Templates
    ↓
Comum (Common) - Moléculas
    ↓
Tailwind - Átomos
```

### Exemplo Prático

```
LocarLanding (Página)
    │
    ├─ HeroSection (Organismo)
    │   │
    │   ├─ SustainableSection (Molécula)
    │   │   └─ <span> (Átomo)
    │   │
    │   └─ <button> (Átomo)
    │
    └─ Navigation (Template)
        └─ MenuItems (Moléculas)
            └─ <button> (Átomo)
```

## 🔀 Fluxo de Interação do Usuário

```
Usuário clica em "Serviços" no menu
    │
    ├─ Navigation.jsx captura evento
    │   │
    │   └─ Chama scrollToSection("servicos")
    │       │
    │       └─ Hook useScroll executa
    │           │
    │           └─ document.getElementById("servicos")
    │               │
    │               └─ element.scrollIntoView()
    │                   │
    │                   └─ Página rola para ServicesSection
    │                       │
    │                       └─ ServicesSection renderiza
    │                           │
    │                           └─ Dados de services [data]
```

## 📐 Sistema de Grid

```
Desktop (>1024px)
┌─────────────────────────────────────┐
│ [Card 1] [Card 2] [Card 3]         │
│ [Card 4] [Card 5] [Card 6]         │
└─────────────────────────────────────┘

Tablet (768-1024px)
┌─────────────────────────┐
│ [Card 1] [Card 2]       │
│ [Card 3] [Card 4]       │
│ [Card 5] [Card 6]       │
└─────────────────────────┘

Mobile (<768px)
┌───────────┐
│ [Card 1]  │
│ [Card 2]  │
│ [Card 3]  │
│ [Card 4]  │
│ [Card 5]  │
│ [Card 6]  │
└───────────┘
```

## 🎭 Estados de Componentes

```
Navigation
    │
    ├─ isScrolled: false
    │   └─ bg: transparent
    │
    └─ isScrolled: true
        └─ bg: white/95 + shadow

Menu Mobile
    │
    ├─ isMenuOpen: false
    │   └─ display: hidden
    │
    └─ isMenuOpen: true
        └─ display: block

Dropdown Sistemas
    │
    ├─ isSistemasOpen: false
    │   └─ display: hidden
    │
    └─ isSistemasOpen: true
        └─ display: block
```

## 🎬 Ciclo de Vida

```
App Inicializa
    │
    ├─ React Router carrega
    │   │
    │   └─ Determina rota (/ ou /sistemas)
    │       │
    │       └─ Renderiza página correspondente
    │
    ├─ LocarLanding monta
    │   │
    │   ├─ useScroll inicializa
    │   │   └─ addEventListener("scroll")
    │   │
    │   ├─ useMenu inicializa
    │   │   └─ Define estados de menus
    │   │
    │   └─ Componentes filhos montam
    │       │
    │       ├─ Navigation
    │       ├─ HeroSection
    │       ├─ GroupSection
    │       ├─ ServicesSection
    │       ├─ EnvironmentSection
    │       ├─ PeopleCultureSection
    │       ├─ ContactSection
    │       └─ Footer
    │
    └─ Página totalmente renderizada
        │
        └─ Usuário pode interagir
```

## 🧩 Reutilização de Componentes

```
CompaniesCarousel
    │
    ├─ Usado em: GroupSection
    │   └─ Props: companies array
    │
    └─ Pode ser usado em:
        ├─ SobreNos (futura página)
        ├─ Parceiros (futura seção)
        └─ Footer (opcional)

SustainableSection
    │
    ├─ Usado em: HeroSection
    │
    └─ Pode ser usado em:
        ├─ Qualquer título destacado
        └─ Banners promocionais
```

## 🎯 Mapa de Dependências

```
LocarLanding
    ├─ depends on: useScroll
    ├─ depends on: useMenu
    ├─ depends on: Navigation
    ├─ depends on: Footer
    └─ depends on: All Sections
        └─ depends on: constants/data

ServicesSection
    ├─ depends on: services (data)
    ├─ depends on: lucide-react (icons)
    └─ no dependencies on other components

Navigation
    ├─ depends on: menuItems (data)
    ├─ depends on: sistemas (data)
    ├─ depends on: links (data)
    └─ depends on: lucide-react (icons)
```

## 📊 Métricas da Estrutura

```
Total de Arquivos: ~20
    ├─ Components: 14
    ├─ Hooks: 2
    ├─ Pages: 2
    ├─ Constants: 1
    └─ Styles: 2

Linhas de Código por Tipo:
    ├─ Components: ~50-150 linhas cada
    ├─ Hooks: ~20-30 linhas cada
    ├─ Pages: ~50-100 linhas cada
    └─ Constants: ~150 linhas

Proporção:
    ├─ 70% Components
    ├─ 15% Data
    ├─ 10% Hooks
    └─ 5% Styles
```

## 🚀 Performance

```
Inicial (Monolítico)
    └─ 1 arquivo grande (~1500 linhas)
        ├─ Difícil de manter
        ├─ Recarrega tudo
        └─ Confuso

Refatorado (Modular)
    └─ ~20 arquivos pequenos (~50-150 linhas)
        ├─ Fácil de manter ✅
        ├─ Code splitting possível ✅
        ├─ Lazy loading possível ✅
        └─ Organizado ✅
```

## 🎓 Conceitos Aplicados

- ✅ **Separation of Concerns**: Layout, Sections, Common
- ✅ **DRY** (Don't Repeat Yourself): Hooks e componentes reutilizáveis
- ✅ **Single Responsibility**: Cada componente faz uma coisa
- ✅ **Component Composition**: Páginas compostas de seções
- ✅ **Data Centralization**: Dados em constants
- ✅ **Hook Pattern**: Lógica extraída para hooks
- ✅ **Props Drilling Mitigation**: Dados vindos de constants
- ✅ **Responsive Design**: Mobile-first com Tailwind
