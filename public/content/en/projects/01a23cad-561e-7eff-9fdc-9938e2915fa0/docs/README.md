## Context

ABP of the 5th semester of Multiplatform Software Development, at Fatec Jacareí, in 2026.1, with the Steel Hard team. Kicker IQ is a prototype system to monitor and analyze the physical performance of football players and support the coaching staff's decisions.

## My role

I was part of the Machine Learning group, in a 7-person team:

- I trained the K-Means model that groups players into physical performance profiles from session metrics.
- I exported the model to ONNX and brought to the team repository the service that runs inference in Node.js.
- I integrated the model service with the system's new database and created new routes for the rest of the application to use.

The first version of the model I built is in the [Player Profile Clustering](project:01a1323d-b9bc-73c0-8bac-2e93e30ee193) project.

## Solution

A web system that imports match data, groups players into profiles, compares athletes, detects performance drops and shows everything in dashboards, including on mobile.

## Technical decisions

Models are trained in Python with scikit-learn and served by Node.js microservices with ONNX Runtime, with no Python in production. The frontend uses Next.js with Tailwind CSS, and the backend uses Node.js, Express, MongoDB and PostgreSQL, all with Docker. The repositories are in the Steel Hard organization: the [main one](https://github.com/Steel-Hard/Kicker_IQ), the [K-Means model](https://github.com/Steel-Hard/Kicker_IQ-model-kmeans) and the [model service](https://github.com/Steel-Hard/Kicker_IQ-model-service).

## Outcome

Project delivered in 3 sprints, from April to June 2026, with every backlog requirement done.
