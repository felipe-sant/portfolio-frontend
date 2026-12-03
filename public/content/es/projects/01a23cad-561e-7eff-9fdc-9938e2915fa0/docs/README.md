## Contexto

ABP del 5.º semestre de Desarrollo de Software Multiplataforma, en la Fatec Jacareí, en 2026.1, con el equipo Steel Hard. Kicker IQ es un prototipo de sistema para monitorear y analizar el rendimiento físico de futbolistas y apoyar las decisiones del cuerpo técnico.

## Mi rol

Formé parte del grupo de Machine Learning, en un equipo de 7 personas:

- Entrené el modelo K-Means que agrupa a los jugadores en perfiles de rendimiento físico a partir de las métricas de sesión.
- Exporté el modelo a ONNX y llevé al repositorio del equipo el servicio que ejecuta la inferencia en Node.js.
- Integré el servicio de modelos con la nueva base de datos del sistema y creé nuevas rutas para que el resto de la aplicación las use.

La primera versión del modelo que desarrollé está en el proyecto [Player Profile Clustering](project:01a1323d-b9bc-73c0-8bac-2e93e30ee193).

## Solución

Un sistema web que importa los datos de los partidos, agrupa a los jugadores en perfiles, compara atletas, detecta caídas de rendimiento y muestra todo en dashboards, también en el celular.

## Decisiones técnicas

Los modelos se entrenan en Python con scikit-learn y se sirven por microservicios en Node.js con ONNX Runtime, sin Python en producción. El frontend usa Next.js con Tailwind CSS, y el backend usa Node.js, Express, MongoDB y PostgreSQL, todo con Docker. Los repositorios están en la organización Steel Hard: el [principal](https://github.com/Steel-Hard/Kicker_IQ), el del [modelo K-Means](https://github.com/Steel-Hard/Kicker_IQ-model-kmeans) y el del [servicio de modelos](https://github.com/Steel-Hard/Kicker_IQ-model-service).

## Resultado

Proyecto entregado en 3 sprints, de abril a junio de 2026, con todos los requisitos del backlog concluidos.
