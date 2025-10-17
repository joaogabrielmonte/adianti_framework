# 💡 Exemplos Práticos

Guia com exemplos reais de como trabalhar com a nova estrutura.

## 🎯 Cenários Comuns

### 1. Adicionar um Novo Serviço

**Cenário**: Empresa começou a oferecer "Reciclagem de Eletrônicos"

**Passo 1**: Adicionar aos dados
```javascript
// src/constants/data.js
export const services = [
  // ... serviços existentes
  {
    icon: "Smartphone", // Ícone do Lucide React
    title: "Reciclagem de Eletrônicos",
    description: "Descarte ambientalmente correto de equipamentos eletrônicos, incluindo computadores, celulares e outros dispositivos.",
    features: [
      "Computadores",
      "Celulares",
      "Tablets",
      "Monitores",
      "Baterias",
      "Cabos e acessórios",
    ],
  }
];
```

**Passo 2**: Atualizar mapeamento de ícones (se necessário)
```javascript
// src/components/sections/ServicesSection.jsx
import { Smartphone } from "lucide-react";

const iconMap = {
  // ... ícones existentes
  Smartphone: Smartphone,
};
```

**Resultado**: Novo card aparece automaticamente na grid de serviços! ✅

---

### 2. Mudar Informações de Contato

**Cenário**: Empresa mudou de telefone e e-mail

```javascript
// src/constants/data.js
export const contactInfo = {
  phone: "(11) 9999-8888",      // ← Novo telefone
  email: "contato@novolocar.com.br",  // ← Novo email
  address: "São Paulo, SP - Brasil"
};
```

**Resultado**: Atualizado automaticamente na seção de contato e footer! ✅

---

### 3. Adicionar Nova Empresa ao Grupo

**Cenário**: Grupo adquiriu nova empresa "EcoTech Solutions"

```javascript
// src/constants/data.js
export const companies = [
  // ... empresas existentes
  {
    name: "EcoTech Solutions",
    sector: "Tecnologia Sustentável",
    color: "#1e40af", // Azul
    logo: "/images/logo-ecotech.png"
  }
];
```

**Passo 2**: Adicionar logo
```bash
# Colocar arquivo em:
/public/images/logo-ecotech.png
```

**Resultado**: Nova empresa aparece no carrossel! ✅

---

### 4. Adicionar Nova Página

**Cenário**: Criar página "Sobre Nós"

**Passo 1**: Criar componente
```javascript
// src/pages/SobreNos.jsx
import React from "react";

const SobreNos = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Sobre <span style={{ color: "#038242" }}>Nós</span>
        </h1>
        <p className="text-xl text-gray-600">
          História da empresa...
        </p>
      </div>
    </div>
  );
};

export default SobreNos;
```

**Passo 2**: Adicionar rota
```typescript
// src/App.tsx
import SobreNos from "./pages/SobreNos.jsx";

<Routes>
  <Route path="/" element={<LocarLanding />} />
  <Route path="/sistemas" element={<SistemasPage />} />
  <Route path="/sobre-nos" element={<SobreNos />} /> {/* Nova rota */}
</Routes>
```

**Passo 3**: Adicionar link no menu (opcional)
```javascript
// src/components/layout/Footer.jsx
<button onClick={() => window.location.href = "/sobre-nos"}>
  Sobre Nós
</button>
```

**Resultado**: Nova página acessível em `/sobre-nos`! ✅

---

### 5. Personalizar Seção Hero

**Cenário**: Mudar texto e botões da seção principal

```javascript
// src/components/sections/HeroSection.jsx

// Título
<h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
  SEU NOVO TÍTULO AQUI <br />
  <SustainableSection />
</h1>

// Descrição
<p className="text-lg sm:text-xl md:text-2xl mb-8 text-green-100 leading-relaxed">
  Sua nova descrição personalizada aqui.
</p>

// Botões
<button
  onClick={() => scrollToSection("servicos")}
  className="..."
>
  Texto do Botão Customizado
  <ArrowRight className="w-5 h-5 ml-2 inline" />
</button>
```

---

### 6. Adicionar Sistema ao Dropdown

**Cenário**: Novo sistema "Portal Cliente"

```javascript
// src/constants/data.js
export const sistemas = [
  // ... sistemas existentes
  {
    name: "Portal Cliente",
    url: "https://portal.locar.srv.br",
    image: "/images/sistemas/portal-cliente.png",
    desc: "Acesso exclusivo para clientes",
  }
];
```

**Resultado**: Aparece automaticamente no dropdown! ✅

---

### 7. Modificar Cores do Tema

**Cenário**: Mudar verde para azul

```javascript
// src/constants/data.js ou criar novo arquivo theme.js
export const theme = {
  primary: "#1e40af",      // Azul (era verde)
  secondary: "#3b82f6",
  accent: "#60a5fa"
};

// Depois usar em components:
<span style={{ color: theme.primary }}>Texto</span>
```

**Método Global** (recomendado):
```css
/* src/styles/index.css */
@layer base {
  :root {
    --color-primary: #1e40af;
    --color-secondary: #3b82f6;
  }
}

/* Usar com Tailwind */
.text-primary { color: var(--color-primary); }
```

---

### 8. Adicionar Validação ao Formulário

**Cenário**: Validar email no formulário de contato

```javascript
// src/components/sections/ContactSection.jsx
import React, { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: ""
  });
  
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    if (!formData.nome) {
      newErrors.nome = "Nome é obrigatório";
    }
    
    if (!formData.email) {
      newErrors.email = "Email é obrigatório";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email inválido";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Enviar formulário
    alert("Formulário válido! Enviando...");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        className={errors.email ? "border-red-500" : ""}
      />
      {errors.email && (
        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
      )}
      {/* Outros campos... */}
    </form>
  );
};
```

---

### 9. Adicionar Animações

**Cenário**: Animar cards ao aparecer na tela

```javascript
// Instalar biblioteca
npm install framer-motion

// src/components/sections/ServicesSection.jsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
  className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8"
>
  {/* Conteúdo do card */}
</motion.div>
```

---

### 10. Adicionar Google Analytics

**Cenário**: Rastrear visitantes

```typescript
// src/App.tsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function App() {
  const location = useLocation();
  
  useEffect(() => {
    // Google Analytics
    if (window.gtag) {
      window.gtag('config', 'G-XXXXXXXXXX', {
        page_path: location.pathname,
      });
    }
  }, [location]);

  return (
    // ... rotas
  );
}
```

```html
<!-- public/index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🔄 Padrões de Código

### Componente Completo

```javascript
import React, { useState, useEffect } from "react";
import { Icon1, Icon2 } from "lucide-react";
import { data } from "../../constants/data";

/**
 * Descrição do componente
 * @param {Object} props - Props do componente
 */
const MeuComponente = ({ prop1, prop2 }) => {
  // Estados
  const [estado, setEstado] = useState(false);
  
  // Effects
  useEffect(() => {
    // Lógica
  }, []);
  
  // Handlers
  const handleClick = () => {
    setEstado(!estado);
  };
  
  // Render
  return (
    <section id="meu-componente" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Conteúdo */}
      </div>
    </section>
  );
};

export default MeuComponente;
```

### Hook Customizado

```javascript
import { useState, useEffect } from "react";

/**
 * Hook para gerenciar funcionalidade X
 * @returns {Object} Estado e funções
 */
export const useMeuHook = () => {
  const [value, setValue] = useState(null);
  
  useEffect(() => {
    // Lógica
  }, []);
  
  const doSomething = () => {
    // Ação
  };
  
  return {
    value,
    setValue,
    doSomething
  };
};
```

### Constante de Dados

```javascript
/**
 * Dados de X
 * @type {Array<Object>}
 */
export const meusDados = [
  {
    id: 1,
    nome: "Item 1",
    descricao: "Descrição",
    // outros campos
  }
];
```

---

## 🎨 Componentes Tailwind Prontos

### Card com Hover

```jsx
<div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
  {/* Conteúdo */}
</div>
```

### Botão Primário

```jsx
<button className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg">
  Texto
</button>
```

### Grid Responsivo

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* Items */}
</div>
```

### Container Centralizado

```jsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Conteúdo */}
</div>
```

---

## 📱 Responsividade

### Breakpoints Tailwind

```
sm:  640px  (mobile landscape)
md:  768px  (tablet)
lg:  1024px (desktop)
xl:  1280px (large desktop)
2xl: 1536px (extra large)
```

### Exemplo Responsivo

```jsx
<div className="
  text-xl sm:text-2xl md:text-3xl lg:text-4xl
  px-4 sm:px-6 lg:px-8
  py-8 md:py-12 lg:py-20
  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
">
  {/* Conteúdo */}
</div>
```

---

## 🐛 Debugging

### Console Logs Úteis

```javascript
// Ver props recebidas
console.log('Props:', { prop1, prop2 });

// Ver estado atual
console.log('Estado:', estado);

// Ver dados carregados
console.log('Dados:', data);
```

### React DevTools

```bash
# Instalar extensão do navegador
# Chrome: React Developer Tools
# Firefox: React Developer Tools
```

---

## ✅ Checklist de Qualidade

Antes de commitar mudanças:

- [ ] Código funciona sem erros
- [ ] Responsivo em mobile/tablet/desktop
- [ ] Nenhum console.log desnecessário
- [ ] Imports organizados
- [ ] Nomes de variáveis descritivos
- [ ] Componentes <= 200 linhas
- [ ] Dados estáticos em constants
- [ ] PropTypes ou TypeScript (se aplicável)

---

## 📚 Recursos Extras

- [Tailwind Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet)
- [Lucide Icons](https://lucide.dev/icons)
- [React Patterns](https://reactpatterns.com)
- [CSS Tricks](https://css-tricks.com)
