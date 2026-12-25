# AI Usage Declaration

## Milestone 1

**Tool Used:** ChatGPT

**Purpose of Use:**
- Explaining React concepts and helping understand project requirements.
- Assisting with debugging and resolving development errors.
- Suggesting and assisting with the implementation of React components and application features.
- Helping prepare project documentation, including the README file.

**Areas Affected:**
- React components and pages.
- Application functionality and styling.
- Project documentation.

## Milestone 2

**Tool Used:** Claude (Anthropic)

**Purpose of Use:** Auditing the team's existing Milestone 2 code against the project
requirements, fixing bugs, implementing missing features, testing, and preparing documentation.

**Affected files and features (significant AI-generated or AI-modified code):**

| Feature | Files |
|---------|-------|
| Central API configuration | `src/config/api.js` |
| Authentication state, session restore, logout, messages | `src/App.jsx`, `src/pages/login.jsx`, `src/pages/register.jsx` |
| Edit game form, component split, "My Games" filter, states | `src/pages/home.jsx`, `src/components/*`, `src/utils/games.js` |
| Styles for forms, messages and mobile | `src/App.css` |
| About page (team names, feature list) | `src/pages/about.jsx` |
| Validation, error handling, sessions, listing all games | `server/server.js`, `server/models/Game.js`, `server/routes/*`, `server/middleware/*`, `server/config/session.js` |
| Dependency updates and project configuration | `package.json`, `server/package.json`, lockfiles, `eslint.config.js`, `.gitignore`, `.env.example` files |
| Documentation | `README.md`, `AI-use.md`, `submission-links.txt`, `RENDER_DEPLOYMENT_GUIDE.md`, `FINAL_TEST_REPORT.md`, `FINAL_REQUIREMENTS_CHECKLIST.md` |

The automated checks listed in `FINAL_TEST_REPORT.md` were run by the AI tool.

**To be confirmed by the team:**
- Whether any AI tool was used for the earlier Milestone 2 backend and authentication code.
- That each member has reviewed the code, run the application, and can explain it.

The students remain responsible for the correctness, security and understanding of all submitted work.
