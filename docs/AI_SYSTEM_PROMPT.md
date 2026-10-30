# TasteBite - AI Assistant Context & System Prompt

This document provides foundational context, architectural knowledge, and guidelines for AI coding assistants working in the **TasteBite** repository.

---

## 1. Project Mission & Identity

**TasteBite** is a full-stack chef recipe discovery platform connecting food lovers with master chefs and world cuisines. It features:
* A **React 18** client built with **Vite**, **Tailwind CSS**, **DaisyUI** (`darkfood` theme), and **React Router DOM v7**.
* A **Firebase Authentication Client SDK (v13+)** integration providing Email/Password, Google OAuth, and GitHub OAuth with protected routes (`PrivateRoute`).
* An **Express.js** REST API backend serving structured chef and recipe collections from JSON datasets (`chefData.json` and `recipeData.json`).
* Client-side PDF export using `react-to-pdf` (`usePDF` hook).

---

## 2. Key Architecture Directives for AI Agents

1. **Monorepo Structure**:
   - `client/`: Frontend SPA application.
   - `server/`: Backend REST API service.
   - `docs/`: Centralized engineering and architectural documentation.

2. **Hardened Security & Zero-Vulnerability Standard**:
   - Both `client/` and `server/` must strictly maintain **`0 vulnerabilities`** on `npm audit`.
   - Never log user credentials (e.g. `password`) to browser developer consoles.
   - Always preserve defensive data access (`Array.isArray()`, optional chaining) across React components.

3. **Routing & Data Loaders**:
   - TasteBite uses React Router DOM v7 data router (`createBrowserRouter`).
   - Routes consume asynchronous `loader` functions to pre-fetch server data.
   - The backend URL is retrieved via `apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '')`.

4. **Component Design Rules**:
   - All interactive toast notifications are surfaced through the root `<ToastContainer />` located in `MainLayout.jsx`. Never duplicate `<ToastContainer />` in sub-components or list items.
   - Maintain the signature dark culinary aesthetic (`bg-base-100`, `text-slate-100`, amber accent `#fbbf24`, rose accent `#f43f5e`).

5. **Server Conventions**:
   - Dynamic port resolution: `process.env.PORT || 5000`.
   - Serverless export pattern: `if (require.main === module) { app.listen(...) }` and `module.exports = app;`.
   - Always provide explicit JSON 404 responses for not-found items.
