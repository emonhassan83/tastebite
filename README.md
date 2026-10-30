# TasteBite - Chef & Recipe Hunter Platform

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.2-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-2.51.6-5A0EF8?style=for-the-badge&logo=daisyui&logoColor=white)](https://daisyui.com/)
[![Firebase Auth](https://img.shields.io/badge/Firebase_Auth-13.1.0-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21+-404D59?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Vulnerabilities](https://img.shields.io/badge/Vulnerabilities-0_Audit_Clean-success?style=for-the-badge)](https://github.com/advisories)

**TasteBite** is a modern, responsive full-stack culinary web application designed for food enthusiasts, home cooks, and culinary professionals. It connects users with world-class master chefs and authentic international recipes across multiple cuisines, complete with real-time Firebase authentication, protected recipe access, favorite recipe tracking, dynamic PDF exporting, and a hardened Express.js REST API.

---

## 📸 Platform Highlights

- 👨‍🍳 **Master Chef Portfolios**: In-depth profiles detailing culinary bio, years of professional experience, total authored recipes, and community appreciation (likes).
- 🍽️ **Interactive Recipe Explorer**: Curated recipes featuring high-resolution food imagery, step-by-step cooking methods, categorized ingredients, and star ratings.
- 🌍 **International Cuisine Collections**: Hand-picked cuisines across Bangladeshi, Indian, Thai, Japanese, Italian, American, Chinese, and Australian culinary traditions.
- 🔒 **Secure Firebase Authentication**: Multi-provider user sign-in via Email/Password, Google OAuth, and GitHub OAuth, plus secure password recovery and profile customization.
- 🛡️ **Protected Client Routes**: Stateful route guards (`PrivateRoute`) preserving destination history for an uninterrupted login-to-recipe transition.
- ⭐ **Recipe Favoriting**: Interactive client-side favorite system with dark-themed toast alerts.
- 📄 **Instant PDF Exporting**: Client-side document generation using modern `react-to-pdf` for offline recipe cooking guides and FAQ learning sheets.
- 🎨 **Modern Dark Culinary UI**: Immersive dark theme (`darkfood`) powered by Tailwind CSS and DaisyUI with warm golden amber accents and smooth animations.
- 🛡️ **Hardened Production Security**: **Zero known vulnerabilities** (`0 vulnerabilities` in both client and server), sanitized logs preventing credential leakage (CWE-532 compliant), and defensive data validation.

---

## 🏗️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, Vite (v8+ with Rolldown optimization), ES Modules |
| **Styling & UI Components** | Tailwind CSS, DaisyUI (Custom `darkfood` theme, `night`, `dark`), Heroicons, React Icons |
| **Routing & Navigation** | React Router DOM v7 (Data Router, `createBrowserRouter`, Dynamic Loaders, Protected Routes) |
| **Authentication** | Firebase Auth Client SDK v13 (Email/Password, Google OAuth, GitHub OAuth, State Observation) |
| **Document Generation** | `react-to-pdf` (usePDF hook) with HTML2Canvas & jsPDF |
| **Feedback & Ratings** | `@smastrom/react-rating`, React Toastify (Dark Theme) |
| **Backend & Server** | Node.js, Express.js (v4.21+), CORS, JSON Parser, Custom Error Handling |
| **Data Layer** | Structured JSON Data Models (`chefData.json`, `recipeData.json`) |
| **Hosting & Deployment** | Firebase Hosting (Frontend), Vercel Serverless Functions (Backend) |

---

## 📚 Technical Documentation

In-depth technical architecture and engineering guides are available in the [`docs/`](./docs/) directory:

- 📐 [**System Architecture**](./docs/ARCHITECTURE.md) - Fullstack topology, sequence flows, and component hierarchies.
- 🔐 [**Authentication & Security**](./docs/AUTHENTICATION.md) - Firebase Auth integration, route guarding, and credential sanitization.
- 📡 [**API Guidelines**](./docs/API_GUIDELINES.md) - RESTful endpoints, request/response contracts, and status code standards.
- 🗄️ [**Data Management**](./docs/DATA_MANAGEMENT.md) - JSON data schemas, cuisine structures, and extension workflows.
- 🚀 [**Deployment Guide**](./docs/DEPLOYMENT.md) - Step-by-step production deployments on Firebase Hosting & Vercel.
- 📁 [**Folder Structure**](./docs/FOLDER_STRUCTURE.md) - Full monorepo directory tree and module organization.
- 💻 [**Local Development**](./docs/development.md) - Local prerequisites, environment variables, and execution steps.
- 🧪 [**Testing & Audit Workflow**](./docs/TESTING_WORKFLOW.md) - Linting, building, API testing, and dependency audit procedures.
- 📏 [**Coding Rules**](./docs/CODING_RULES.md) - React, Tailwind, and Node.js code quality standards.
- 🤖 [**AI System Prompt**](./docs/AI_SYSTEM_PROMPT.md) - Engineering context for AI pair programmers.

---

## 🚀 Quick Start Guide

### 1. Clone Repository
```bash
git clone https://github.com/emonhassan83/taste-bite.git
cd taste-bite
```

---

### 2. Configure & Run Backend (`server/`)

```bash
cd server

# Install dependencies
npm install

# Copy environment variables template
cp .env.example .env

# Start server in development mode (using nodemon)
npm run dev

# Or run standard start
npm start
```
* The server will run at: `http://localhost:5000`
* Healthcheck endpoint: `http://localhost:5000/`

---

### 3. Configure & Run Frontend (`client/`)

```bash
cd ../client

# Install dependencies
npm install

# Setup local environment variables
cp .env.example .env.local
```

Ensure `client/.env.local` contains your Firebase project credentials:
```env
VITE_APIKEY=your_firebase_api_key
VITE_AUTHDOMAIN=your_project.firebaseapp.com
VITE_PROJECTID=your_project_id
VITE_STORAGEBUCKET=your_project.appspot.com
VITE_MESSAGINGSENDERID=your_messaging_sender_id
VITE_APPID=your_app_id

VITE_API_URL=http://localhost:5000
```

Start the Vite development server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🧪 Verification & Builds

```bash
# Verify client code style and ESLint rules
cd client
npm run lint

# Compile production client build
npm run build

# Audit dependencies (verifies 0 vulnerabilities)
npm audit
```

---

## 📡 REST API Summary

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Service health status message | Public |
| `GET` | `/allData` | Complete list of regional cuisines and chefs | Public |
| `GET` | `/recipeData` | All chef cards with complete recipe collections | Public |
| `GET` | `/recipeData/:id` | Single chef profile and recipes by ID (with 404 guard) | Public |

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
