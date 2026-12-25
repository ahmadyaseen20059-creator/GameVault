# GameVault 🎮

GameVault is a full-stack MERN web application for managing a personal game library.
Users register, log in, add their games and track their status. Every user can browse
the games in the system, but only the owner of a game can change or delete it.

Milestone 1 was a React prototype with local mock data. Milestone 2 connects the same
application to an Express API and a MongoDB database.

## Features

- Registration, login and logout with session cookies (passwords hashed with bcrypt).
- Session restored after refreshing the page.
- View all games or only "My Games", and view the details of one game.
- Add, edit, delete and change the status of your own games.
- Search by name and sort by name, rating or release year, working together.
- Server-side validation and owner-only authorization.
- Loading, success, error and empty states; delete confirmation.
- Responsive layout for desktop and mobile.

## Technologies Used

- **Frontend:** React, React Router, Vite, CSS
- **Backend:** Node.js, Express, express-session, connect-mongo, bcryptjs, CORS
- **Database:** MongoDB with Mongoose
- **Deployment:** Render (Static Site + Web Service) and MongoDB Atlas

## Folder Structure

```
GameVault/
├── public/                  Static files
├── src/                     React frontend
│   ├── components/          Navbar, Notice, Controls, GameCard, GameDetails, GameForm, GameImage
│   ├── config/api.js        Central API configuration (VITE_API_URL)
│   ├── pages/               home, login, register, about
│   ├── utils/games.js       Filtering, sorting and status helpers
│   └── App.jsx              Routes and authentication state
├── server/                  Express backend
│   ├── config/              Database connection and session cookie options
│   ├── middleware/          requireAuth, requireGameOwner, errorHandler
│   ├── models/              User and Game Mongoose models
│   ├── routes/              authRoutes and games
│   └── server.js
├── .env.example             Frontend environment example
├── index.html
└── package.json             Frontend package
```

## Local Setup

Requirements: Node.js 22 (or 20.19+) and MongoDB (local or MongoDB Atlas).

```bash
git clone https://github.com/ahmadyaseen20059-creator/GameVault.git
cd GameVault
```

### Backend (terminal 1)

```bash
cd server
npm install
cp .env.example .env      # then edit .env
npm run dev               # http://localhost:5000
```

### Frontend (terminal 2, from the project root)

```bash
npm install
cp .env.example .env
npm run dev               # http://localhost:5173
```

Other commands: `npm run lint`, `npm run build`, `npm run preview`.

## Environment Variables

| Where    | Name             | Purpose |
|----------|------------------|---------|
| Frontend | `VITE_API_URL`   | Backend address without `/api` (on Render with the rewrite rule: the static site's own address) |
| Backend  | `MONGO_URI`      | MongoDB connection string |
| Backend  | `SESSION_SECRET` | Long random string that signs the session cookie |
| Backend  | `CLIENT_URL`     | Frontend address, used for CORS |
| Backend  | `NODE_ENV`       | `development` or `production` |
| Backend  | `PORT`           | Optional locally; Render sets it automatically |

Never commit `.env` files.

## API Endpoints

| Method | Endpoint             | Access        | Description |
|--------|----------------------|---------------|-------------|
| POST   | `/api/auth/register` | Public        | Create an account and log in |
| POST   | `/api/auth/login`    | Public        | Log in |
| POST   | `/api/auth/logout`   | Public        | Destroy the session |
| GET    | `/api/auth/me`       | Logged in     | Current user |
| GET    | `/api/games`         | Logged in     | All games |
| GET    | `/api/games/:id`     | Logged in     | One game |
| POST   | `/api/games`         | Logged in     | Add a game (owner is set by the server) |
| PUT    | `/api/games/:id`     | Owner only    | Edit a game |
| PATCH  | `/api/games/:id`     | Owner only    | Change status |
| DELETE | `/api/games/:id`     | Owner only    | Delete a game |

Status codes: 200, 201, 400 (invalid input), 401 (not logged in), 403 (not the owner),
404 (not found), 409 (email already registered), 500 (server error).

## Deployment

See [RENDER_DEPLOYMENT_GUIDE.md](RENDER_DEPLOYMENT_GUIDE.md).

## Deployed URLs

- Frontend: **PENDING** (to be verified after the Milestone 2 deployment).
  The Milestone 1 prototype was submitted at https://gamevault-fxo0.onrender.com
- API base URL: **PENDING**

## Team and Contributions

| Student | ID | Assigned responsibilities (Milestone 1) | Milestone 2 contribution |
|---------|----|-----------------------------------------|--------------------------|
| Ahmad Yaseen Abd-Alrahman | 2338429 | Project setup, main page, and game display | **To be confirmed by the team** |
| Abdelrahman Falah Al-Masadeh | 2234766 | Login, Registration, and About pages | **To be confirmed by the team** |
| Abdallah Mohamad Daghmin | 2339042 | Search, sorting, styling, and application testing | **To be confirmed by the team** |

AI assistance is declared in [AI-use.md](AI-use.md).
