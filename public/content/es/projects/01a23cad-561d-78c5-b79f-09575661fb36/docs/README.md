## Contexto

ABP (llamado API en la Fatec São José dos Campos) del 3.er semestre de Desarrollo de Software Multiplataforma, en 2024.1, con el Equipo CodeLand. El objetivo era una plataforma de gestión de los activos de una empresa, con registro, historial de mantenimientos y un dashboard con indicadores.

## Mi rol

Fui desarrollador full stack en el equipo de 7 personas, con más de 100 commits entre frontend y backend:

- Armé la base del frontend: rutas, barra de navegación con menú hamburguesa y CSS Modules.
- Hice las páginas de activos (lista, detalles, edición, mantenimientos próximos e indicador de disponibilidad) y de usuarios (lista, detalles y filtros), conectadas al backend.
- En el backend en Java, creé las rutas de listado de activos y usuarios y la actualización de activos, y corregí el activo que no volvía a quedar disponible al terminar el mantenimiento.
- Hice el sistema de notificaciones de activos vencidos o por vencer y de mantenimientos que van a empezar o terminar, con historial.

## Solución

Una plataforma web para registrar activos y usuarios, anotar mantenimientos, seguir indicadores en un dashboard y recibir alertas de vencimiento.

## Decisiones técnicas

Frontend en React con TypeScript, CSS Modules y Bootstrap. Backend en Java con Spring Boot (Web, Data JPA, Security y Mail), JWT y MySQL, con stored procedure y transacción en la actualización de activos. Frontend y backend están en repositorios separados: [frontend](https://github.com/Equipe-CodeLand/API-2024.1-Front-End) y [backend](https://github.com/Equipe-CodeLand/API-2024.1-Back-End).

## Resultado

Proyecto concluido en 4 sprints, con informes en la [wiki del repositorio principal](https://github.com/Equipe-CodeLand/API-2024.1/wiki).
