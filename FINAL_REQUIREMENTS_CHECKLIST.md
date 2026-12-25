# Final Requirements Checklist

`[x]` done and tested locally. `[ ]` still needs an action by the team.

## A. Same application
- [x] Milestone 1 React application continued (same design, pages and navigation).
- [x] Combined search and sorting kept.
- [x] Mock data replaced with API data.
- [x] Login and registration forms work.

## B. REST API and persistence
- [x] Retrieve all, retrieve one, create, update, delete (Express + Mongoose).
- [x] Meaningful schema fields, validation and `owner` reference.
- [x] Appropriate success and error status codes.

## C. Authentication
- [x] Register, login, logout.
- [x] bcrypt password hashing; passwords never returned.
- [x] Session-based authentication with HTTP-only cookies, stored in MongoDB.
- [x] Secrets read from environment variables.

## D. Authorization
- [x] Only logged-in users can create.
- [x] Only the owner can update or delete (checked on the server, 403).
- [x] Interface hides these actions for non-owners.

## E. Client-server integration
- [x] Loading, success, empty and error states.
- [x] List updates after create, update and delete.
- [x] Navigation reflects the login state.

## F. Deployment
- [x] Code and guide prepared for Render and Atlas.
- [ ] MongoDB Atlas cluster created.
- [ ] API deployed as a Render Web Service.
- [ ] React deployed as a Render Static Site with both rewrite rules.
- [ ] Deployed application verified end to end.

## Submission
- [x] README, AI-use declaration, test report, deployment guide.
- [ ] Deployed URLs added to README and submission-links.txt.
- [ ] Final commit hash added to submission-links.txt.
- [ ] Each student's Milestone 2 contribution confirmed in README.
- [ ] Each student has meaningful commits from their own GitHub account.
- [ ] Source archive matches the submitted commit.
- [ ] Each student can explain the code and make a small change.

## Where to find things (for the code review)

| Topic | File |
|-------|------|
| Password hashing, sessions, logout | `server/routes/authRoutes.js` |
| Session and cookie settings, CORS | `server/server.js`, `server/config/session.js` |
| Login check | `server/middleware/requireAuth.js` |
| Ownership check | `server/middleware/requireGameOwner.js` |
| Schema and validation | `server/models/Game.js` |
| CRUD routes | `server/routes/games.js` |
| API calls and cookies from React | `src/config/api.js` |
| Login state and routes | `src/App.jsx` |
| CRUD in the interface | `src/pages/home.jsx` |
| Search, sort, "My Games" | `src/utils/games.js` |
