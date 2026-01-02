# Deployment Instructions

## 1. Environment Variables

- Copy `.env.example` to `.env` and fill in your production API URL and keys.
- Never commit your real `.env` file to version control.

## 2. Production Build

- Run `npm run build` to generate a production-ready build in the `dist/` folder.
- Serve the `dist/` folder with a static server (e.g., Vercel, Netlify, Azure Static Web Apps, or `serve` npm package).

## 3. Backend API

- Ensure your backend is deployed and accessible at the URL set in `VITE_API_URL` in your `.env` file.

## 4. Static Assets

- All static assets should be placed in the `public/` folder for Vite to include them in the build.

## 5. Security

- Do not expose secrets or sensitive keys in the frontend or in your repository.

---
For more details, see the Vite and React deployment documentation.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
