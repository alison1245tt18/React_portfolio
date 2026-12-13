# Portfólio

Portfólio de Alison Pimenta em React com tema claro/escuro e projetos carregados pela API pública do GitHub.

**Deploy:** https://react-portfolio-beige-one-27.vercel.app/

## Telas
| Desktop | Mobile |
|---|---|
| ![Desktop](desktop.png) | ![Mobile](mobile.png) |

## Tecnologias
React, Vite, React Router, Tailwind CSS, Context API e API do GitHub.

## Como rodar
```bash
npm install
npm run dev
npm run build
```

## Estrutura
- `src/components`: peças reutilizáveis
- `src/pages`: telas ligadas às rotas
- `src/services`: comunicação com a API
- `src/contexts`: tema global
- `src/hooks`: lógica reutilizável

## Reflexões
**Por que separar `pages`, `components` e `services`?**

Cada parte tem uma responsabilidade: as páginas montam as telas, os componentes são reaproveitados e os services concentram o acesso à API. Assim fica mais fácil achar, corrigir e ampliar o código.

**Qual o impacto de um projeto documentado e publicado, e por que o README é lido primeiro?**

Um projeto publicado permite ver o resultado funcionando sem instalar nada, e a documentação mostra que sei explicar o que construí. O README costuma ser a primeira coisa lida porque aparece na página inicial do repositório e resume o que o projeto faz, com quais tecnologias e onde testar, antes de qualquer análise do código.
