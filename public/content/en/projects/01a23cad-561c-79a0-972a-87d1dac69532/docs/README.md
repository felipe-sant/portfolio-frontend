## Context

ABP (called API at Fatec São José dos Campos) of the 2nd semester of Multiplatform Software Development, in 2023.2, with Team CodeLand. The challenge was a service call management system, with planning, tracking and control of support. CallNet focuses on fixed internet problems.

## My role

I was a full stack developer in the 7-person team, with 33 commits across frontend and backend:

- I built the header with a hamburger menu and links that change with the page.
- I built the login screen and, on the backend, the email and password check and the user type check.
- I built the customer and administrator home screens, the customer's common problems section, and standardized the CSS of the three views.
- I built the administrator report, with charts of tickets by priority, topic and shift and of average time, connected to the database and filtered by topic and period.

## Solution

A web system with three views (customer, agent and administrator) to open, handle and follow tickets, plus analytical reports for the administrator.

## Technical decisions

Frontend in React with TypeScript and Materialize CSS, with React Google Charts. Backend in Node.js with Express, TypeORM and MySQL, with JWT authentication. Frontend and backend live in separate repositories: [frontend](https://github.com/Equipe-CodeLand/API-2023.2-Front-End) and [backend](https://github.com/Equipe-CodeLand/API-2023.2-Back-End).

## Outcome

Project completed in 4 sprints, with each sprint's report in the [main repository](https://github.com/Equipe-CodeLand/API-2023.2).
