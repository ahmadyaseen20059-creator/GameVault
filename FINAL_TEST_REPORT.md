# Final Test Report

Date: 25 December 2026. Run by the AI assistant (Claude) in a Linux workspace.

Environment: Node.js 22, a real MongoDB 8.0 server running locally, Chromium (Playwright).
The test scripts were temporary and are not part of the project.

## Summary

| Check | Result |
|-------|--------|
| API tests with two accounts | 62 passed, 0 failed |
| Browser tests on a production build | 41 passed, 0 failed |
| Local development mode (ports 5173 and 5000): register, refresh, logout | Passed |
| `npm run lint` | No errors |
| `npm run build` | Successful |
| `npm audit` (frontend and backend) | 0 vulnerabilities |

For the browser tests a small local server imitated the Render Static Site: it served `dist/`,
forwarded `/api/*` to the API (which ran with `NODE_ENV=production`) and returned `index.html`
for other paths. This is a simulation, not Render.

## Results

| # | Item | How it was checked | Result |
|---|------|--------------------|--------|
| 1 | Registration | Valid, invalid, duplicate email; password hashed in database | Passed |
| 2 | Login | Correct, wrong password, unknown email, injection object | Passed |
| 3 | Logout | Cookie cleared, old cookie rejected; no success message when server is down | Passed |
| 4 | Session after refresh | Refresh and API restart | Passed |
| 5 | Fetching data | Records read from MongoDB | Passed |
| 6 | Game details | API and interface | Passed |
| 7 | Adding games | Including spoofed `owner` and `_id` (ignored) | Passed |
| 8 | Editing games | All fields, invalid values, persisted after refresh | Passed |
| 9 | Changing status | API and interface | Passed |
| 10 | Deleting games | Cancel and confirm | Passed |
| 11 | Search + sort | Together, for name, rating and year | Passed |
| 12 | Unauthenticated access | All protected endpoints return 401 | Passed |
| 13 | Ownership | Second account: no buttons, direct PUT/PATCH/DELETE return 403 | Passed |
| 14 | Invalid input | 400 with a message; invalid ID 400; unknown ID 404 | Passed |
| 15 | UI states | Loading, success, empty, error, retry, expired session | Passed |
| 16 | Responsive layout | 1280, 375 and 320 px, no horizontal overflow | Passed |
| 17 | Production build | `vite build` | Passed |
| 18 | Frontend/backend communication | Same-origin rewrite and cross-port development | Passed |
| 19 | Persistence | Data and sessions remain after API restart | Passed |
| 20 | Deployment configuration | Production cookie flags and CORS headers checked locally | Passed locally only |

## Problem found and fixed during testing

When a session expired, the "session has ended" message was replaced by "Please log in first".
Fixed in `src/pages/home.jsx`, then the browser tests were run again.

## Not tested (needs live services)

- MongoDB Atlas connection.
- Render build and deployment, the Render rewrite rules, and cookies on the real `onrender.com` domains.
- Safari, Firefox and physical phones.
- Loading external game images from the internet.
