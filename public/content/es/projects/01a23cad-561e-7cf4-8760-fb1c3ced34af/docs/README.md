## Contexto

ABP del 2.º semestre de Desarrollo de Software Multiplataforma, recursado en la Fatec Jacareí en 2024.2 después de mi traslado, con el equipo Steel Hard. VitalU es un food tracker: el usuario registra los datos del cuerpo y las comidas, y el sistema calcula las calorías y muestra el consumo diario.

## Mi rol

Fui desarrollador full stack en el equipo de 6 personas, con 18 commits:

- Hice la página de perfil, con foto, nombre, información y alimentos del día, adaptada para tableta.
- Conecté el perfil a la base de datos y creé en el backend las rutas de datos del usuario y de alimentos por fecha.
- Hice la lista de alimentos consumidos en el día, con navegación a los días anteriores.
- Hice el botón de cerrar sesión, el campo de cálculo de la tasa basal y corregí el perfil de usuario sin registros.

## Solución

Una aplicación web para registrar comidas y seguir calorías y consumo diario en informes con gráficos.

## Decisiones técnicas

Frontend en React con TypeScript, Vite, styled-components y gráficos con Recharts. Backend en Node.js con Express, PostgreSQL y autenticación por JWT. Frontend y backend están en el mismo [repositorio](https://github.com/Steel-Hard/VitalU).

## Resultado

Proyecto entregado en 3 sprints, de septiembre a octubre de 2024.
