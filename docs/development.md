# TasteBite - Local Development Setup Guide

This guide provides step-by-step instructions for configuring, running, and debugging the full-stack **TasteBite** development environment locally.

---

## 1. Prerequisites

Ensure you have the following installed on your machine:
* **Node.js**: v20+ or v22+ (`node -v`)
* **npm**: v10+ (`npm -v`)
* **Git**: (`git --version`)

---

## 2. Clone Repository

```bash
git clone https://github.com/emonhassan83/taste-bite.git
cd taste-bite
```

---

## 3. Backend Setup (`server/`)

### 1. Navigate to Server Directory:
```bash
cd server
```

### 2. Install Dependencies:
```bash
npm install
```

### 3. Setup Environment Variables:
Copy the example environment template:
```bash
cp .env.example .env
```
*(Optionally set `PORT=5000` if you wish to override the default port).*

### 4. Start Development Server:
```bash
# Runs with nodemon for hot-reloading
npm run dev

# Or run standard node process
npm start
```

* Backend server will start at: `http://localhost:5000`
* Test endpoint: `http://localhost:5000/` &rarr; `{"message":"tastebite server is running!"}`

---

## 4. Frontend Setup (`client/`)

### 1. Navigate to Client Directory:
Open a separate terminal window:
```bash
cd client
```

### 2. Install Dependencies:
```bash
npm install
```

### 3. Setup Environment Variables:
Copy the example environment template:
```bash
cp .env.example .env.local
```

Edit `client/.env.local` with your Firebase project credentials and local backend URL:
```env
VITE_APIKEY=your_firebase_api_key
VITE_AUTHDOMAIN=your_project.firebaseapp.com
VITE_PROJECTID=your_project_id
VITE_STORAGEBUCKET=your_project.appspot.com
VITE_MESSAGINGSENDERID=your_messaging_sender_id
VITE_APPID=your_app_id

VITE_API_URL=http://localhost:5000
```

### 4. Start Frontend Development Server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 5. Development Scripts Reference

### Client (`client/package.json`):
* `npm run dev`: Starts Vite local development server with Hot Module Replacement (HMR).
* `npm run build`: Bundles the application using Vite/Rolldown into `dist/`.
* `npm run lint`: Executes ESLint across `src/` to verify code quality.
* `npm run preview`: Locally previews the production `dist/` bundle.

### Server (`server/package.json`):
* `npm run dev`: Boots server with `nodemon` for auto-restarts on code edits.
* `npm start`: Runs server using standard `node index.js`.

---

## 6. Troubleshooting Common Issues

1. **`TypeError: fetch failed (EACCES / ENOTFOUND)`**:
   - Ensure the backend server (`server/index.js`) is running on `http://localhost:5000` before accessing `/recipePage` on the client.
2. **Firebase Auth Popup Blocked**:
   - Verify that `localhost` is added to your Firebase Console under **Authentication &rarr; Settings &rarr; Authorized Domains**.
3. **Stale Vite Cache**:
   - If UI changes aren't updating, delete `client/node_modules/.vite` and rerun `npm run dev`.
