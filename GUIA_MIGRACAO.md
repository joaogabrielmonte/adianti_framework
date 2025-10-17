# 🔄 Guia de Migração

Este guia ajuda a migrar do código antigo (monolítico) para a nova estrutura modular.

## 📋 Checklist de Migração

- [ ] Backup do código antigo
- [ ] Instalar dependências
- [ ] Mover arquivos para nova estrutura
- [ ] Atualizar imports
- [ ] Testar funcionalidades
- [ ] Remover arquivos antigos

## 🗂️ Mapeamento de Arquivos

### Antes → Depois

```
Estrutura Antiga                     Nova Estrutura
─────────────────────────────────────────────────────────────
components/
  LocarLanding.jsx         →        src/pages/LocarLanding.jsx
                           →        src/components/layout/Navigation.jsx
                           →        src/components/layout/Footer.jsx
                           →        src/components/sections/HeroSection.jsx
                           →        src/components/sections/GroupSection.jsx
                           →        src/components/sections/ServicesSection.jsx
                           →        src/components/sections/EnvironmentSection.jsx
                           →        src/components/sections/PeopleCultureSection.jsx
                           →        src/components/sections/ContactSection.jsx
                           →        src/hooks/useScroll.js
                           →        src/hooks/useMenu.js
                           →        src/constants/data.js

  CompaniesCarouselContinuous.jsx → src/components/common/CompaniesCarouselContinuous.jsx
  ComunicadosPage.jsx      →        src/components/common/ComunicadosPage.jsx
  SistemasPage.jsx         →        src/pages/SistemasPage.jsx
  SustainableSection.jsx   →        src/components/common/SustainableSection.jsx

app.css                    →        src/styles/app.css
index.css                  →        src/styles/index.css
app.tsx                    →        src/App.tsx
```

## 🔧 Passos de Migração

### 1. Preparação
```bash
# Criar backup
cp -r components components_backup
cp -r src src_backup

# Criar nova estrutura (já feito!)
# Os arquivos já estão em src/
```

### 2. Atualizar Imports no arquivo principal

**Antes (index.tsx ou main.tsx):**
```typescript
import './index.css'
import './app.css'
```

**Depois:**
```typescript
import './styles/index.css'
import './styles/app.css'
```

### 3. Verificar Rotas

**app.tsx** já está atualizado:
```typescript
import LocarLanding from "./pages/LocarLanding.jsx";
import SistemasPage from "./pages/SistemasPage.jsx";
```

### 4. Mover Imagens (se necessário)
```bash
# Se as imagens estão em /public/images, não precisa fazer nada
# Caso contrário, mova para /public/images/
```

### 5. Atualizar package.json (se necessário)

Certifique-se de que tem as dependências:
```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "react-router-dom": "^6.x",
    "lucide-react": "^0.x"
  },
  "devDependencies": {
    "tailwindcss": "^3.x",
    "@types/react": "^18.x",
    "@types/react-dom": "^18.x"
  }
}
```

## 🧪 Testes Pós-Migração

### Funcionalidades para Testar

1. **Navegação**
   - [ ] Menu desktop funciona
   - [ ] Menu mobile abre/fecha
   - [ ] Scroll suave entre seções
   - [ ] Active state nos links

2. **Dropdowns**
   - [ ] Dropdown de sistemas abre/fecha
   - [ ] Links dos sistemas funcionam

3. **Botões**
   - [ ] Botão "Vagas" abre link externo
   - [ ] Botões de CTA funcionam
   - [ ] Formulário de contato envia

4. **Seções**
   - [ ] Hero section carrega
   - [ ] Carrossel de empresas anima
   - [ ] Cards de serviços exibem
   - [ ] Estatísticas aparecem
   - [ ] Footer renderiza

5. **Responsividade**
   - [ ] Mobile (< 768px)
   - [ ] Tablet (768px - 1024px)
   - [ ] Desktop (> 1024px)

## 🐛 Resolução de Problemas

### Erro: "Module not found"
```bash
# Verificar se o caminho está correto
# Era: import X from './components/X'
# Agora: import X from './src/components/...'
```

### Estilos não carregam
```bash
# Verificar imports no arquivo principal
import './src/styles/index.css'
import './src/styles/app.css'
```

### Imagens não aparecem
```bash
# Verificar se as imagens estão em /public/images/
# Os caminhos devem ser: /images/nome.png
```

### TypeScript reclama de .jsx
```typescript
// No tsconfig.json, adicionar:
{
  "compilerOptions": {
    "allowJs": true,
    "jsx": "react-jsx"
  }
}
```

## 📝 Customizações Comuns

### Adicionar Nova Empresa no Carrossel
```javascript
// src/constants/data.js
export const companies = [
  ...companies,
  {
    name: "Nova Empresa",
    sector: "Setor",
    color: "#038242",
    logo: "/images/logo-nova.png"
  }
];
```

### Adicionar Novo Serviço
```javascript
// src/constants/data.js
export const services = [
  ...services,
  {
    icon: "NomeIcone", // Ver lucide-react para opções
    title: "Novo Serviço",
    description: "Descrição detalhada...",
    features: ["Feature 1", "Feature 2"]
  }
];
```

### Mudar Informações de Contato
```javascript
// src/constants/data.js
export const contactInfo = {
  phone: "(11) XXXX-XXXX",
  email: "novo@email.com",
  address: "Novo Endereço"
};
```

### Adicionar Item ao Menu
```javascript
// src/constants/data.js
export const menuItems = [
  ...menuItems,
  "nova-secao"
];

// Depois criar a seção correspondente com id="nova-secao"
```

## 🎯 Próximos Passos

Após a migração bem-sucedida:

1. **Remover código antigo**
   ```bash
   rm -rf components_backup
   ```

2. **Commitar mudanças**
   ```bash
   git add .
   git commit -m "refactor: migrar para estrutura modular"
   ```

3. **Documentar mudanças customizadas**
   - Manter registro de modificações específicas do projeto

4. **Treinar equipe**
   - Apresentar nova estrutura
   - Explicar convenções
   - Mostrar como adicionar features

## 📚 Recursos

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

## 💡 Dicas

1. **Mantenha a estrutura**: Não misture conceitos entre pastas
2. **Use TypeScript**: Migre gradualmente para .tsx
3. **Teste sempre**: Cada mudança deve ser testada
4. **Documente**: Atualize README com mudanças específicas
5. **Code Review**: Revise mudanças antes de fazer merge

## ❓ Dúvidas Frequentes

**Q: Posso voltar para estrutura antiga?**  
A: Sim, se fez backup. Mas a nova estrutura é melhor para manutenção.

**Q: Como adiciono uma nova página?**  
A: Crie em `src/pages/`, adicione rota em `App.tsx`.

**Q: Onde ficam os estilos?**  
A: Classes Tailwind inline + `src/styles/app.css` para customizações.

**Q: Como funciona o sistema de rotas?**  
A: React Router DOM gerencia. Ver `src/App.tsx`.

**Q: Preciso TypeScript?**  
A: Não é obrigatório, mas recomendado para projetos maiores.
