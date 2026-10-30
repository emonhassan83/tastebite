# TasteBite - Production Deployment Guide

This guide provides end-to-end instructions for deploying **TasteBite Client** to **Firebase Hosting** and **TasteBite Server** to **Vercel Serverless**.

---

## 1. Architecture & Hosting Topology

```mermaid
flowchart LR
    ClientBrowser["Browser Client"]
    FBHosting["Firebase Hosting (Static CDN)"]
    Vercel["Vercel Serverless (Node.js API)"]
    FirebaseAuth["Firebase Authentication"]

    ClientBrowser -->|"HTTPS / Assets"| FBHosting
    ClientBrowser -->|"API Requests (VITE_API_URL)"| Vercel
    ClientBrowser -->|"OAuth & JWT Sessions"| FirebaseAuth
```

---

## 2. Deploying Backend (`server/`) to Vercel

The backend includes a pre-configured [`vercel.json`](file:///d:/Level%202%20Dev/portfolio-project/others/taste-bite/server/vercel.json) file:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.js",
      "use": "@now/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "index.js"
    }
  ]
}
```

### Deployment Steps:
1. **Install Vercel CLI** (or connect your GitHub repository to [vercel.com](https://vercel.com)):
   ```bash
   npm install -g vercel
   ```
2. **Navigate to server directory**:
   ```bash
   cd server
   ```
3. **Deploy via CLI**:
   ```bash
   vercel --prod
   ```
4. **Environment Variables**:
   * Set `PORT` (defaults automatically on Vercel).
   * Note the resulting production URL (e.g., `https://taste-bite-server.vercel.app`).

---

## 3. Deploying Frontend (`client/`) to Firebase Hosting

The frontend repository includes pre-configured [`firebase.json`](file:///d:/Level%202%20Dev/portfolio-project/others/taste-bite/client/firebase.json) and [`.firebaserc`](file:///d:/Level%202%20Dev/portfolio-project/others/taste-bite/client/.firebaserc):

```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

### Deployment Steps:
1. **Navigate to client directory**:
   ```bash
   cd client
   ```
2. **Set Production API URL in `.env.local` / CI Environment**:
   ```env
   VITE_API_URL=https://taste-bite-server.vercel.app
   ```
3. **Compile Production Build**:
   ```bash
   npm run build
   ```
   * The output files will be created in `client/dist/`.
4. **Install Firebase CLI & Login**:
   ```bash
   npm install -g firebase-tools
   firebase login
   ```
5. **Deploy to Firebase Hosting**:
   ```bash
   firebase deploy --only hosting
   ```

---

## 4. Pre-Deployment Verification Checklist

Before pushing to production, verify:
* [ ] `cd client && npm run lint` passes with 0 errors.
* [ ] `cd client && npm run build` compiles into `dist/` cleanly.
* [ ] `cd client && npm audit` reports `found 0 vulnerabilities`.
* [ ] `cd server && npm audit` reports `found 0 vulnerabilities`.
* [ ] Environment variables in `.env.local` and Vercel dashboard are synchronized.
* [ ] Firebase Auth Authorized Domains include your custom domain and `firebaseapp.com`.
