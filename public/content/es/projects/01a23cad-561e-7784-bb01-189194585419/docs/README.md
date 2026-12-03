## Contexto

ABP del 4.º semestre de Desarrollo de Software Multiplataforma, en la Fatec Jacareí, en 2025.1. Azimuth transmite, recibe, guarda y muestra en un mapa la ubicación de boyas (derivadores), con los datos capturados por una placa Arduino.

## Mi rol

Fui el responsable del desarrollo de la aplicación móvil, en el equipo de 5 personas, con foco en:

- Renderizado y manejo de mapas, con marcadores de las boyas y la línea del historial de ubicación.
- La función de ubicar una boya, con el estado gestionado en Redux.
- Pantallas iniciales, navegación y pestaña de filtros.
- Generación y descarga de informes de ubicación en CSV.

## Solución

Una aplicación móvil que consume una API GraphQL con las posiciones enviadas por las boyas y muestra la posición actual y el recorrido de cada una en el mapa.

## Decisiones técnicas

Aplicación en React Native con Expo, TypeScript, Redux Toolkit, React Navigation y react-native-maps. Backend en Node.js con Express, GraphQL (Apollo Server) y MongoDB, con autenticación por JWT. La captura de las posiciones la hace un Arduino.

## Resultado

Proyecto entregado en 3 sprints, de abril a junio de 2025. El código está en el [repositorio del proyecto](https://github.com/jacksonrcmachado/AZIMUTH).
