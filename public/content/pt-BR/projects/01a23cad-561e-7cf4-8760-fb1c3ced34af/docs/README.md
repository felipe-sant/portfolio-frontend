## Contexto

ABP do 2º semestre de Desenvolvimento de Software Multiplataforma, refeito na Fatec Jacareí em 2024.2 depois da minha transferência, com a equipe Steel Hard. O VitalU é um food tracker: o usuário registra os dados do corpo e as refeições, e o sistema calcula as calorias e mostra o consumo diário.

## Meu papel

Fui desenvolvedor full stack no time de 6 pessoas, com 18 commits:

- Fiz a página de perfil, com foto, nome, informações e alimentos do dia, adaptada para tablet.
- Liguei o perfil ao banco e criei no backend as rotas de dados do usuário e de alimentos por data.
- Fiz a lista de alimentos consumidos no dia, com navegação para os dias anteriores.
- Fiz o botão de sair, o campo de cálculo da taxa basal e corrigi o perfil de usuário sem registros.

## Solução

Uma aplicação web para registrar refeições e acompanhar calorias e consumo diário em relatórios com gráficos.

## Decisões técnicas

Frontend em React com TypeScript, Vite, styled-components e gráficos com Recharts. Backend em Node.js com Express, PostgreSQL e autenticação por JWT. Frontend e backend ficam no mesmo [repositório](https://github.com/Steel-Hard/VitalU).

## Resultado

Projeto entregue em 3 sprints, de setembro a outubro de 2024.
