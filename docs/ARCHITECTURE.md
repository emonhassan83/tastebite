# TasteBite - System Architecture

This document describes the high-level system architecture, client-server topology, data flow, component hierarchies, and security design of the **TasteBite** platform.

---

## 1. System Topology Overview

TasteBite operates on a decoupled full-stack architecture consisting of a **React Single-Page Application (SPA)** client and an **Express.js REST API** backend service.

```mermaid
flowchart TD
    subgraph Client ["Client Layer (React 18 + Vite)"]
        UI["Tailwind CSS + DaisyUI UI"]
        Router["React Router DOM (Data Router)"]
        AuthCtx["AuthProvider (Firebase SDK)"]
        PDF["PDF Generator (react-to-pdf)"]
    end

    subgraph CloudAuth ["Identity Provider"]
        Firebase["Firebase Authentication (Google, GitHub, Email/Pass)"]
    end

    subgraph Backend ["Server Layer (Node.js + Express)"]
        API["Express App Router"]
        CorsMW["CORS & JSON Middleware"]
        DataStore[("JSON Datastore: chefData.json & recipeData.json")]
    end

    UI --> Router
    Router --> AuthCtx
    AuthCtx <-->|"Auth Tokens & Sessions"| Firebase
    Router -->|"Loaders / Fetch API"| API
    API --> CorsMW
    CorsMW --> DataStore
    UI --> PDF
```

---

## 2. Client Architecture (`client/`)

The client is built on modern React 18 using Vite as the bundler.

### Key Architectural Pillars

1. **Declarative Routing with Loaders**:
   - Utilizes `react-router-dom` v7 with `createBrowserRouter`.
   - Data is pre-fetched during route transitions via asynchronous `loader` functions (e.g., `/recipePage` loads `/recipeData`, and `/recipePage/:id` loads `/recipeData/:id`).
   - Ensures zero layout waterfalls and centralized error boundaries via `ErrorPage`.

2. **State & Authentication Management**:
   - **`AuthProvider`**: Encapsulates user session observation (`onAuthStateChanged`), social OAuth popups, and email/password authentication via React Context API (`AuthContext`).
   - **`PrivateRoute`**: High-order route wrapper that checks session state. Unauthenticated requests are redirected to `/login`, preserving `location.state.from` for post-login destination return.

3. **Styling & Theming Architecture**:
   - Built with **Tailwind CSS** utility classes and custom animations (`fadeInUp`, `float`, `glow`).
   - Theme configuration managed by **DaisyUI** with a bespoke culinary theme (`darkfood`):
     - `primary`: `#fbbf24` (Warm amber gold)
     - `secondary`: `#f43f5e` (Rose accent for favorites)
     - `base-100`: `#0f172a` (Deep slate background)

4. **Component Hierarchy**:
   ```
   MainLayout (Header + Outlet + Footer + ToastContainer)
   ├── Home
   │   ├── Banner / Hero
   │   ├── Category (Hand-Picked Collections)
   │   ├── SectionOne (Popular Recipes)
   │   ├── SectionTwo (What's New)
   │   └── NewsLatterSection
   ├── RecipePage (All Chefs Grid)
   │   └── SingleChef Cards
   ├── ChefDetails (Protected Detail View)
   │   ├── Chef Bio Card
   │   └── RecipeList (Individual Recipe Cards + Ratings + Favorite Button)
   ├── Blog (Learning Hub + PDF Export)
   ├── AboutUs
   ├── UserDetails (User Profile)
   ├── Login & Register
   └── ErrorPage (404 Fallback)
   ```

---

## 3. Server Architecture (`server/`)

The backend is a lightweight, high-performance Node.js REST API service built on Express.

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant Express as Express Server (index.js)
    participant Storage as JSON Data Store

    User->>Express: GET /recipeData/:id
    Note over Express: CORS validation & route matching
    Express->>Storage: Find recipe by ID (chefData / recipeData)
    alt Recipe Found
        Storage-->>Express: Return matched object
        Express-->>User: 200 OK (JSON)
    else Recipe Not Found
        Express-->>User: 404 Not Found ({ error: "Recipe not found" })
    end
```

### Express Middleware Pipeline
1. **`cors()`**: Enables safe cross-origin resource sharing between client and server environments.
2. **`express.json()`**: Pre-parses incoming JSON request bodies.
3. **Route Handlers**: Direct mapping to structured datasets (`chefData.json` and `recipeData.json`).
4. **404 Catch-All**: Intercepts unmapped paths and returns consistent JSON errors `{ error: "Route not found" }`.
5. **Global Error Middleware**: Prevents server crashes by catching runtime exceptions and returning 500 status.
6. **Serverless Portability**: Configured with `if (require.main === module)` to support both persistent container runtime (`app.listen`) and Vercel Serverless Function execution.

---

## 4. Security & Hardening Design

* **Zero Vulnerability Baseline**: Both client and server package trees maintain `0 vulnerabilities` under `npm audit`.
* **CWE-532 Compliance (Log Sanitization)**: Form credentials (passwords) are strictly excluded from console logging.
* **Defensive Frontend Rendering**: All data mapping uses `Array.isArray()` and optional chaining guards to avoid runtime `TypeError` exceptions.
* **Environment Variable Hygiene**: All API keys and endpoints are accessed through Vite environment variables (`import.meta.env`) with explicit fallback definitions.
