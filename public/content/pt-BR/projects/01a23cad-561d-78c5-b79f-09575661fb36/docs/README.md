## Contexto

ABP (chamada de API na Fatec São José dos Campos) do 3º semestre de Desenvolvimento de Software Multiplataforma, em 2024.1, com a Equipe CodeLand. O objetivo era uma plataforma de gestão dos ativos de uma empresa, com cadastro, histórico de manutenções e um dashboard com indicadores.

## Meu papel

Fui desenvolvedor full stack no time de 7 pessoas, com mais de 100 commits entre frontend e backend:

- Montei a base do frontend: rotas, barra de navegação com menu hambúrguer e CSS Modules.
- Fiz as páginas de ativos (lista, detalhes, edição, manutenções futuras e indicador de disponibilidade) e de usuários (lista, detalhes e filtros), ligadas ao backend.
- No backend em Java, criei as rotas de listagem de ativos e usuários e a atualização de ativos, e corrigi o ativo que não voltava a ficar disponível ao fim da manutenção.
- Fiz o sistema de notificações de ativos vencidos ou perto de vencer e de manutenções que vão começar ou terminar, com histórico.

## Solução

Uma plataforma web para cadastrar ativos e usuários, registrar manutenções, acompanhar indicadores num dashboard e receber alertas de vencimento.

## Decisões técnicas

Frontend em React com TypeScript, CSS Modules e Bootstrap. Backend em Java com Spring Boot (Web, Data JPA, Security e Mail), JWT e MySQL, com stored procedure e transação na atualização de ativos. Frontend e backend ficam em repositórios separados: [frontend](https://github.com/Equipe-CodeLand/API-2024.1-Front-End) e [backend](https://github.com/Equipe-CodeLand/API-2024.1-Back-End).

## Resultado

Projeto concluído em 4 sprints, com relatórios na [wiki do repositório principal](https://github.com/Equipe-CodeLand/API-2024.1/wiki).
