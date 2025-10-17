# 🚀 Quick Start Guide

Guia rápido para começar a trabalhar com a estrutura refatorada.

## ⚡ Setup Rápido

```bash
# 1. Instalar dependências
npm install

# 2. Rodar projeto
npm run dev

# 3. Abrir no navegador
http://localhost:5173
```

## 📁 Estrutura Simplificada

```
src/
├── components/
│   ├── layout/      → Header, Footer
│   ├── sections/    → Seções da página
│   └── common/      → Componentes reutilizáveis
├── pages/           → Páginas completas
├── hooks/           → Lógica reutilizável
├── constants/       → Dados estáticos
└── styles/          → CSS
```

## 🎯 3 Mudanças Mais Comuns

### 1️⃣ Editar Texto
```javascript
// src/constants/data.js
export const contactInfo = {
  phone: "SEU TELEFONE",
  email: "SEU EMAIL",
  address: "SEU ENDEREÇO"
};
```

### 2️⃣ Adicionar Serviço
```javascript
// src/constants/data.js
export const services = [
  ...services,
  {
    icon: "NomeIcone",
    title: "Novo Serviço",
    description: "Descrição...",
    features: ["Item 1", "Item 2"]
  }
];
```

### 3️⃣ Adicionar Empresa
```javascript
// src/constants/data.js
export const companies = [
  ...companies,
  {
    name: "Nova Empresa",
    sector: "Setor",
    color: "#038242",
    logo: "/images/logo.png"
  }
];
```

## 📖 Arquivos Importantes

| Arquivo | O que faz |
|---------|-----------|
| `src/constants/data.js` | **TODOS OS DADOS** (textos, links, etc) |
| `src/pages/LocarLanding.jsx` | Página principal |
| `src/components/layout/Navigation.jsx` | Menu |
| `src/App.tsx` | Rotas |

## 🎨 Onde Encontrar Cada Coisa

- **Mudar textos** → `src/constants/data.js`
- **Mudar layout** → `src/components/sections/`
- **Adicionar página** → `src/pages/` + `src/App.tsx`
- **Mudar estilos** → Classes Tailwind inline
- **Adicionar animação** → `src/styles/app.css`

## 🆘 Ajuda Rápida

**Erro "Module not found"?**
→ Verificar caminho do import

**Estilos não aparecem?**
→ Verificar se importou CSS no arquivo principal

**Imagem não carrega?**
→ Colocar em `/public/images/` e usar `/images/nome.png`

## 📚 Documentação Completa

- `README.md` - Visão geral
- `ESTRUTURA.md` - Arquitetura detalhada
- `COMPONENTES.md` - Todos os componentes
- `EXEMPLOS.md` - Exemplos práticos
- `GUIA_MIGRACAO.md` - Como migrar código antigo

## 💡 Dica

**90% das mudanças = editar `src/constants/data.js`**

Comece sempre por lá! 🎯
