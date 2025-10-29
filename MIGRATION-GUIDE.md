# Guia de Migração: HTML/CSS para Angular

## Passo 1: Criar Projeto Angular
```bash
# Instalar Angular CLI globalmente (se não tiver)
npm install -g @angular/cli

# Criar novo projeto
ng new nome-do-projeto --routing=true --style=css

# Entrar na pasta do projeto
cd nome-do-projeto
```

## Passo 2: Criar Estrutura de Componentes
```bash
# Criar componentes para as páginas
ng generate component pages/home
ng generate component pages/about
```

## Passo 3: Configurar Rotas
Em `src/app/app.routes.ts`:
```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent }
];
```

## Passo 4: Migrar Arquivos
1. Layout Principal (`src/app/app.html`):
   - Copiar cabeçalho e rodapé do HTML original
   - Adicionar `<router-outlet></router-outlet>`
   - Substituir links `href` por `routerLink`

2. Componentes (`src/app/pages/`):
   - Home: copiar conteúdo principal do `index.html`
   - About: copiar conteúdo principal do `about.html`

3. Estilos:
   - Global (`src/styles.css`): copiar reset, variáveis e estilos globais
   - Componentes: copiar estilos específicos para cada arquivo .css

4. Assets:
   - Criar pasta `src/assets/`
   - Copiar imagens e recursos do projeto original

## Passo 5: Ajustar Imports e Módulos
Em `src/app/app.ts`:
```typescript
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // ... lógica do componente
}
```

## Passo 6: Configurar angular.json
Verificar configuração de assets:
```json
{
  "assets": [
    {
      "glob": "**/*",
      "input": "src/assets",
      "output": "/assets"
    }
  ]
}
```

## Recursos Adicionais
- Adicionar autenticação:
  - Criar overlay de login no app.html
  - Implementar lógica de auth no app.ts
  - Proteger rotas com guards (opcional)

- Melhorias de UX:
  - Implementar loading
  - Adicionar feedback de erro
  - Configurar transições/animações

## Comandos Úteis
```bash
# Desenvolvimento
ng serve          # iniciar servidor
ng serve --open   # iniciar e abrir navegador
ng build          # build de produção

# Gerar Componentes
ng generate component novo-componente
ng generate service novo-servico
```

## Dicas de Debug
- Verificar console do navegador para erros
- Usar DevTools Angular para debug
- Confirmar imports em cada componente
- Validar caminhos de assets/imagens