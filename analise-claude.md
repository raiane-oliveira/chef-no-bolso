Analisando o PDF (escrito quando só existia o frontend) contra os dois READMEs atuais (frontend + backend prontos), aqui estão os trechos do PDF que não fazem mais sentido ou estão desatualizados/inconsistentes:

## 1. Seção "Sobre o Projeto"
> "O projeto também contempla um sistema de fidelidade (acúmulo de pontos) e autenticação de usuários para acompanhamento de pedidos."

→ Nenhum dos dois READMEs menciona programa de fidelidade/pontos. Se não foi implementado no backend, precisa ser removido ou ajustado.

## 2. Seção 2.2.2 "Fluxo da loja (admin)"
> "1. O administrador irá acessar o sistema pelo navegador em http://localhost:3000/admin/"

→ O README geral não menciona uma rota `/admin/` separada; descreve acesso via menu "Minha conta" → "Gerenciar produtos".

> "3. Ele também conseguirá visualizar a quantidade de pedidos realizados e entregas feitas."

→ Não há conceito de "entregas" nos READMEs atuais (não existe rota de entrega/status de entregador no backend).

## 3. Seção 2.2.3 "Fluxo do entregador" (seção inteira)
> "2.2.3 Fluxo do entregador
> 1. O entregador irá acessar o sistema pelo navegador em http://localhost:3000/
> 2. Ao fazer login, será redirecionado para a página de entregas feitas por ele
> 3. Ele também poderá visualizar as entregas em andamento e finalizá-las assim que o pedido for entregue."

→ Não existe papel de "entregador" em nenhum dos READMEs (só há Cliente e Administrador/CUSTOMER e ADMIN). Essa seção inteira não corresponde ao que foi construído.

## 4. Seção 2.3 "Páginas do Sistema"
→ Faltam páginas que existem no README geral: página/menu "Minha conta" (Meus dados, Meus pedidos, Sair) e o painel administrativo de produtos. A lista atual (Home, Pedidos, Login, Cadastro) está incompleta.

## 5. Seção 2.4 "Regras de Negócio"
> "Cadastro: Campos obrigatórios: nome, telefone, email e senha."

→ O exemplo de requisição do backend (`register`) só usa `name`, `email`, `password` — sem telefone.

> "Produtos: Cada produto possui id, nome, descrição, preço e imagem."

→ O exemplo de criação de produto no backend inclui também `category`, que está faltando aqui.

> "Programa de fidelidade: A cada R$ 1,00 em compras o cliente acumula 1 ponto. Novos clientes ganham 50 pontos automaticamente. Pontos podem ser trocados por prêmios (entrega grátis, dindins gratuitos, etc.)."

→ Não aparece em nenhum README; provavelmente não foi implementado.

> "Disponibilidade: O botão de finalizar pedido fica desabilitado quando o estabelecimento está fechado."

→ Não confirmado em nenhum dos READMEs — verificar se foi implementado.

## 6. Seção 4.2 "Frontend" (Instalação)
> "1. pnpm install
> 2. pnpm dev (ambiente de desenvolvimento)"

→ O README geral usa `npm install` / `npm run dev` para o frontend, não pnpm.

## 7. Seção 4.3 "Backend" (Instalação)
> "1. npm install
> 2. copy .env.example .env
> 3. docker compose up -d
> 4. npm dev (ambiente de desenvolvimento)"

→ O README do backend não menciona Docker em nenhum momento (instrução é instalar MongoDB Community Server localmente). Além disso, o comando correto é `npm run dev`, não `npm dev`.

## 8. Seção 5.1 "Repositório no GitHub"
> "Frontend: https://github.com/raiane-oliveira/chef-no-bolso
> Backend: https://github.com/raiane-oliveira/chef-no-bolso"

→ Os dois links são idênticos — se backend e frontend estão no mesmo repositório (conforme estrutura do README geral com pastas `backend/` e `frontend/`), talvez precise indicar isso como "monorepo" em vez de dois links iguais, ou corrigir se forem repositórios diferentes.

## 9. Tabela de Requisitos (Seção 5.2) e parágrafo de priorização
> "RF13 | Cadastrar e autenticar usuário admin | Baixa | Não entregue"
> "RF17 | Painel administrativo para CRUD de produtos | Baixa | Não entregue"
> "RF19 | Listagem de categorias | Baixa | Não entregue"

→ Segundo os READMEs, essas funcionalidades **foram** implementadas (existe role ADMIN, rotas de CRUD de produtos, e rota `GET /categories`). Status precisa mudar para "Entregue".

> "Dos 19 requisitos funcionais levantados, 12 foram classificados como alta prioridade e efetivamente entregues (RF01 a RF12). Os 7 requisitos restantes (RF13 a RF19), relacionados à área administrativa e ao gerenciamento de entregadores, foram classificados como baixa prioridade para este ciclo e não foram implementados."

→ Esse parágrafo precisa ser reescrito, já que parte de RF13–RF19 agora foi entregue (admin/categorias), enquanto RF14, RF15, RF16 (relacionados a entregador) continuam não implementados e provavelmente devem ser removidos do escopo, já que não há papel de entregador no sistema atual.
