## Context

ABP of the 4th semester of Multiplatform Software Development, at Fatec Jacareí, in 2025.1. Azimuth transmits, receives, stores and shows on a map the location of buoys (drifters), with data captured by an Arduino board.

## My role

I was responsible for developing the mobile app, in the 5-person team, focusing on:

- Rendering and handling maps, with buoy markers and the location history line.
- The feature to locate a buoy, with state managed in Redux.
- Home screens, navigation and the filters tab.
- Generating and downloading location reports in CSV.

## Solution

A mobile app that consumes a GraphQL API with the positions sent by the buoys and shows each buoy's current position and path on the map.

## Technical decisions

App in React Native with Expo, TypeScript, Redux Toolkit, React Navigation and react-native-maps. Backend in Node.js with Express, GraphQL (Apollo Server) and MongoDB, with JWT authentication. Positions are captured by an Arduino.

## Outcome

Project delivered in 3 sprints, from April to June 2025. The code is in the [project repository](https://github.com/jacksonrcmachado/AZIMUTH).
