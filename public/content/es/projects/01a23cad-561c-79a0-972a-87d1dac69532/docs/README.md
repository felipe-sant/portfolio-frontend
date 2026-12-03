## Contexto

ABP (llamado API en la Fatec São José dos Campos) del 2.º semestre de Desarrollo de Software Multiplataforma, en 2023.2, con el Equipo CodeLand. El desafío era un sistema de gestión de llamadas de servicio, con planificación, seguimiento y control de la atención. CallNet se enfoca en problemas de internet fija.

## Mi rol

Fui desarrollador full stack en el equipo de 7 personas, con 33 commits entre frontend y backend:

- Hice el encabezado con menú hamburguesa y enlaces que cambian según la página.
- Hice la pantalla de inicio de sesión y, en el backend, la verificación de correo y contraseña y la comprobación del tipo de usuario.
- Hice las pantallas de inicio de cliente y administrador, la sección de problemas comunes del cliente y estandaricé el CSS de las tres vistas.
- Hice el informe del administrador, con gráficos de tickets por prioridad, tema y turno y de tiempo promedio, conectados a la base de datos y con filtro por tema y período.

## Solución

Un sistema web con tres vistas (cliente, agente y administrador) para abrir, atender y seguir tickets, además de informes analíticos para el administrador.

## Decisiones técnicas

Frontend en React con TypeScript y Materialize CSS, con gráficos de React Google Charts. Backend en Node.js con Express, TypeORM y MySQL, con autenticación por JWT. Frontend y backend están en repositorios separados: [frontend](https://github.com/Equipe-CodeLand/API-2023.2-Front-End) y [backend](https://github.com/Equipe-CodeLand/API-2023.2-Back-End).

## Resultado

Proyecto concluido en 4 sprints, con los informes de cada sprint en el [repositorio principal](https://github.com/Equipe-CodeLand/API-2023.2).
