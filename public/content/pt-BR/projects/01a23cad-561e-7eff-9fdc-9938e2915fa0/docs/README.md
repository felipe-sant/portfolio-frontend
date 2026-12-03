## Contexto

ABP do 5º semestre de Desenvolvimento de Software Multiplataforma, na Fatec Jacareí, em 2026.1, com a equipe Steel Hard. O Kicker IQ é um protótipo de sistema para monitorar e analisar o desempenho físico de atletas de futebol e apoiar as decisões da comissão técnica.

## Meu papel

Fiz parte do time de Machine Learning, num time de 7 pessoas:

- Treinei o modelo de K-Means que classifica os jogadores em perfis de desempenho físico a partir das métricas de sessão.
- Exportei o modelo para ONNX e levei para o repositório da equipe o serviço que roda a inferência em Node.js.
- Integrei o serviço de modelos ao novo banco de dados do sistema e criei novas rotas para o restante da aplicação consumir.

A versão do modelo que desenvolvi primeiro está no projeto [Player Profile Clustering](project:01a1323d-b9bc-73c0-8bac-2e93e30ee193).

## Solução

Um sistema web que importa os dados das partidas, classifica os jogadores em perfis, compara atletas, detecta quedas de desempenho e mostra tudo em dashboards, inclusive no celular.

## Decisões técnicas

Os modelos são treinados em Python com scikit-learn e servidos por microsserviços em Node.js com ONNX Runtime, sem precisar de Python em produção. O frontend usa Next.js com Tailwind CSS, e o backend usa Node.js, Express, MongoDB e PostgreSQL, tudo com Docker. Os repositórios estão na organização Steel Hard: o [principal](https://github.com/Steel-Hard/Kicker_IQ), o do [modelo K-Means](https://github.com/Steel-Hard/Kicker_IQ-model-kmeans) e o do [serviço de modelos](https://github.com/Steel-Hard/Kicker_IQ-model-service).

## Resultado

Projeto entregue em 3 sprints, de abril a junho de 2026, com todos os requisitos do backlog concluídos.
