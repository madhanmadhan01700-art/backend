
# GOD HAND - Backend API

Backend API prototype for the GOD HAND game.

## Technologies
- Node.js
- Express.js
- CORS

## Features
- Creator Mode API
- Destroyer Mode API
- Level information
- Player progress tracking

## Installation

1. Install Node.js.
2. Clone this repository.
3. Open the project folder in a terminal.
4. Run:

npm install

5. Start the server:

npm start

The API runs at http://localhost:5000

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | API status |
| GET | /api/health | Health check |
| GET | /api/modes | Game modes |
| GET | /api/levels | All levels |
| GET | /api/levels?mode=creator | Creator levels |
| GET | /api/levels?mode=destroyer | Destroyer levels |
| GET | /api/levels/creator/1 | Specific level |
| GET | /api/progress/:playerId | Player progress |
| POST | /api/progress | Save completed level |

## Note
Player progress currently uses temporary in-memory storage.
A permanent database and authentication are not connected yet.
