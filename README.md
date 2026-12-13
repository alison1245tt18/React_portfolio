# Portfólio

Entrega parcial do projeto final de Desenvolvimento de Interfaces Dinâmicas e Reativas.

## Escopo
- Agora: navegação (Início, Projetos, Sobre), tema claro/escuro e lista de repositórios pela API do GitHub.
- Próximos passos: formulário de contato com validação, detalhes dos projetos e deploy.

## Como rodar
```bash
npm install
npm run dev
```
Edite `src/config.js` com seu nome e usuário do GitHub.

## Estrutura
- `src/components`: peças reutilizáveis (Layout, Header, Footer, Button, Card)
- `src/pages`: telas ligadas às rotas
- `src/services`: comunicação com a API
- `src/contexts`: estado global (tema)
- `src/hooks`: lógica reutilizável (`useRepos`)

## Reflexão
**Qual a importância de separar `pages`, `components` e `services` em um projeto que está crescendo?**

Cada parte passa a ter uma responsabilidade clara. As páginas montam as telas, os componentes são reaproveitados em várias delas e os services concentram o acesso à API. Se um endereço ou formato de resposta mudar, o ajuste começa em um só lugar, sem procurar `fetch` espalhado pelo código. Isso também facilita testar, corrigir erros e trabalhar em equipe, porque cada pessoa sabe onde mexer e altera menos os mesmos arquivos.
