## Contexto

ABP (chamada de API na Fatec São José dos Campos) do 2º semestre de Desenvolvimento de Software Multiplataforma, em 2023.2, com a Equipe CodeLand. O desafio era um sistema de gestão de chamadas de serviço, com planejamento, acompanhamento e controle do atendimento. O CallNet foca em problemas de internet fixa.

## Meu papel

Fui desenvolvedor full stack no time de 7 pessoas, com 33 commits entre frontend e backend:

- Fiz o cabeçalho com menu hambúrguer e links que mudam conforme a página.
- Fiz a tela de login e, no backend, a verificação de e-mail e senha e a checagem do tipo de usuário.
- Fiz as telas iniciais de cliente e administrador, a seção de problemas comuns do cliente e padronizei o CSS das três visões.
- Fiz o relatório do administrador, com gráficos de chamados por prioridade, tema e turno e de tempo médio, ligados ao banco e com filtro por tema e período.

## Solução

Um sistema web com três visões (cliente, atendente e administrador) para abrir, atender e acompanhar chamados, mais relatórios analíticos para o administrador.

## Decisões técnicas

Frontend em React com TypeScript e Materialize CSS, com gráficos do React Google Charts. Backend em Node.js com Express, TypeORM e MySQL, com autenticação por JWT. Frontend e backend ficam em repositórios separados: [frontend](https://github.com/Equipe-CodeLand/API-2023.2-Front-End) e [backend](https://github.com/Equipe-CodeLand/API-2023.2-Back-End).

## Resultado

Projeto concluído em 4 sprints, com os relatórios de cada sprint no [repositório principal](https://github.com/Equipe-CodeLand/API-2023.2).
