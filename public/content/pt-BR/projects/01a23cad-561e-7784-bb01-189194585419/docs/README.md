## Contexto

ABP do 4º semestre de Desenvolvimento de Software Multiplataforma, na Fatec Jacareí, em 2025.1. O Azimuth transmite, recebe, guarda e mostra em mapa a localização de boias (derivadores), com os dados capturados por uma placa Arduino.

## Meu papel

Fui o responsável pelo desenvolvimento do aplicativo mobile, no time de 5 pessoas, com foco em:

- Renderização e manipulação de mapas, com marcadores das boias e a linha do histórico de localização.
- Função de localizar uma boia, com o estado gerenciado em Redux.
- Telas iniciais, navegação e aba de filtros.
- Geração e download de relatórios de localização em CSV.

## Solução

Um aplicativo mobile que consome uma API GraphQL com as posições enviadas pelas boias e mostra a posição atual e o trajeto de cada uma no mapa.

## Decisões técnicas

Aplicativo em React Native com Expo, TypeScript, Redux Toolkit, React Navigation e react-native-maps. Backend em Node.js com Express, GraphQL (Apollo Server) e MongoDB, com autenticação por JWT. A captura das posições é feita por Arduino.

## Resultado

Projeto entregue em 3 sprints, de abril a junho de 2025. O código está no [repositório do projeto](https://github.com/jacksonrcmachado/AZIMUTH).
