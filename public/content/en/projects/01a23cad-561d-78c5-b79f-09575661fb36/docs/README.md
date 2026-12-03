## Context

ABP (called API at Fatec São José dos Campos) of the 3rd semester of Multiplatform Software Development, in 2024.1, with Team CodeLand. The goal was a platform to manage a company's assets, with registration, maintenance history and a dashboard with indicators.

## My role

I was a full stack developer in the 7-person team, with over 100 commits across frontend and backend:

- I set up the frontend base: routes, navigation bar with a hamburger menu and CSS Modules.
- I built the asset pages (list, details, editing, upcoming maintenance and availability indicator) and the user pages (list, details and filters), connected to the backend.
- On the Java backend, I created the asset and user listing routes and the asset update, and fixed the asset that did not become available again when maintenance ended.
- I built the notification system for expired or soon-to-expire assets and for maintenance about to start or end, with history.

## Solution

A web platform to register assets and users, log maintenance, follow indicators on a dashboard and get expiration alerts.

## Technical decisions

Frontend in React with TypeScript, CSS Modules and Bootstrap. Backend in Java with Spring Boot (Web, Data JPA, Security and Mail), JWT and MySQL, with a stored procedure and a transaction in the asset update. Frontend and backend live in separate repositories: [frontend](https://github.com/Equipe-CodeLand/API-2024.1-Front-End) and [backend](https://github.com/Equipe-CodeLand/API-2024.1-Back-End).

## Outcome

Project completed in 4 sprints, with reports in the [main repository's wiki](https://github.com/Equipe-CodeLand/API-2024.1/wiki).
