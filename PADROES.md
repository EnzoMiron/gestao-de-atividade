# Padrões do projeto
 
Este arquivo é a "planta da obra". Todo mundo segue as mesmas regras para o projeto não virar bagunça e para evitar conflitos no Git. Se algo precisar mudar, a mudança entra aqui primeiro, por PR.
 
## 1. Como rodar
 
1. `npm run install:all` instala as dependências da raiz, do backend e do frontend.
2. Crie o `backend/.env` com o conteúdo passado pelo responsável.
3. `npm run dev` roda frontend e backend juntos.
 
Portas: frontend em `5173` e backend em `3000`.
 
## 2. Estrutura de pastas
 
```
gestao-de-atividades/
  README.md
  PADROES.md
  package.json              (scripts que rodam tudo junto)
  backend/
    server.js               (configura e liga o servidor)
    .env                    (NÃO vai para o Git)
    src/
      routes/               (um arquivo por assunto: auth.routes.js, tasks.routes.js)
    db/
      migrations/           (criada quando o banco for configurado)
  frontend/
    src/
      pages/                (uma pasta por página: Pagina/Pagina.tsx + Pagina.module.css)
      components/           (elementos usados em várias páginas: Layout, menu, cabeçalho...)
      services/             (funções que chamam a API)
      styles/               (variables.css e global.css)
      types/                (tipos TypeScript compartilhados)
      App.tsx               (registra as rotas das páginas)
```
 
## 3. Nomenclatura
 
- **Idioma:** código (variáveis, funções, arquivos, tabelas, rotas) em inglês. Textos que aparecem na tela em português.
- **Páginas e componentes React:** `PascalCase` (`TaskList.tsx`).
- **Variáveis e funções:** `camelCase` (`createdAt`, `getTasks`).
- **Arquivos de rota:** `assunto.routes.js` (`tasks.routes.js`).
- **Tabelas:** plural e `snake_case` (`tasks`, `users`). **Colunas:** `snake_case` (`created_at`).
- **Classes CSS:** `camelCase` dentro dos arquivos `.module.css` (`styles.taskCard`).
 
## 4. Visual
 
- Cores, fontes, espaçamentos e arredondamentos ficam no `frontend/src/styles/variables.css`. Nenhuma página escreve cor ou medida solta: sempre `var(--nome)`. Mudar o visual do projeto inteiro é editar esse arquivo.
- O CSS de cada página fica em um arquivo próprio, ao lado dela, no formato **CSS Modules** (`Pagina.module.css`). As classes valem só para aquela página, então cada pessoa muda o visual da sua página sem afetar as outras.
- Elementos usados em várias páginas (menu, cabeçalho, rodapé, botões padrão) ficam em `components/`, com o CSS junto, ou em `styles/` quando forem estilos globais.
- Nada de estilo direto no JSX (`style={{...}}`).
 
## 5. API
 
- Todas as rotas começam com `/api/` e usam o assunto no plural: `GET /api/tasks`, `POST /api/tasks`, `PUT /api/tasks/:id`, `DELETE /api/tasks/:id`.
- No `server.js` cada arquivo de rotas é ligado a um prefixo (`/api/tasks`). Por isso, **dentro** do arquivo de rotas, os endereços são relativos: `router.get('/')` vira `GET /api/tasks`.
- Respostas de erro sempre no mesmo formato: `{ "error": "mensagem" }`.
- Chamadas à API a partir do front ficam em `services/`, nunca direto dentro das páginas.
 
## 6. Git e fluxo de trabalho
 
- **Ninguém commita direto na `main`.** Cada tarefa vira uma branch, e a branch vira um PR.
- Antes de começar: atualize a `main` local e crie a branch a partir dela.
- Nome das branches: `feature/nome-curto` ou `fix/nome-curto`.
- Mensagens de commit: `feat: ...` (algo novo), `fix: ...` (correção), `docs: ...` (documentação), `chore: ...` (configuração e organização). Exemplo: `feat: cria listagem de tarefas`.
- Um PR por tarefa, pequeno, com uma descrição curta do que foi feito. O PR é revisado e o merge é feito pelo mantenedor.
- Antes de abrir o PR, traga a `main` atualizada para a sua branch e resolva os conflitos localmente.
- Tarefas e responsáveis são organizados em Issues e no quadro do GitHub Projects. O PR cita a issue que resolve.
- O deploy na Vercel é feito só pelo mantenedor, a partir da `main`.
 
## 7. Segredos e variáveis de ambiente
 
- O `.env` **nunca** vai para o Git (já está no `.gitignore`). O conteúdo é passado pelo mantenedor.
- Senha, URL de banco e chave de API ficam só no `.env`, nunca no código.
- Cada pessoa usa o **seu próprio banco local**. As credenciais do banco de produção ficam só com o mantenedor.
- No frontend, variáveis com prefixo `VITE_` vão para dentro do código que o navegador baixa e qualquer pessoa consegue ler. Nunca coloque segredos nelas.
- Se um segredo for commitado por engano, avise o grupo: a chave precisa ser **trocada**, não basta apagar o commit.
 
## 8. Banco de dados e migrations
 
O banco ainda será configurado. As regras abaixo já valem:
 
- Mudanças na estrutura do banco são feitas por **migrations**: arquivos `.sql` dentro de `backend/db/migrations/`, executados em ordem. Elas descrevem e criam as tabelas e colunas, e qualquer pessoa chega ao mesmo banco rodando todas.
- O nome do arquivo começa com data e hora: `20261205_1030_create_tasks.sql`. Assim duas pessoas em branches diferentes não criam o mesmo número.
- **Nunca edite uma migration que já foi para a `main`.** Para mudar algo, crie uma migration nova.
- Cada pessoa cria o banco **vazio** na própria máquina, configura o endereço no seu `.env` e roda as migrations. Dados de exemplo ficam em `backend/db/seeds/`.
- A mesma migration roda no banco de produção, só trocando o endereço no `.env`.
 

 
