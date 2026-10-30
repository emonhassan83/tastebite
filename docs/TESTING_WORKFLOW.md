# TasteBite - Testing & Quality Assurance Workflow

This document details the code quality, static analysis, build verification, API validation, and manual testing procedures for **TasteBite**.

---

## 1. Automated Verification Commands

### 1. Client Linting (ESLint)
Checks syntax, React hooks rules, and code cleanliness across all client source files:
```bash
cd client
npm run lint
```
*Expected output: Exit code 0, 0 errors, 0 warnings.*

### 2. Client Production Build (Vite)
Compiles, tree-shakes, and bundles client assets for deployment:
```bash
cd client
npm run build
```
*Expected output: Successful generation of HTML, CSS, and JS chunks in `client/dist/` in under 10 seconds.*

### 3. Dependency Security Audits (`npm audit`)
Verifies that no known vulnerabilities exist in either client or server dependencies:
```bash
# In client/
cd client
npm audit

# In server/
cd ../server
npm audit
```
*Expected output: `found 0 vulnerabilities` in both packages.*

---

## 2. Server API Verification via cURL

Start the server locally (`cd server && npm run dev`), then execute these verification queries:

### 1. Health Status:
```bash
curl -i http://localhost:5000/
```
*Expected: `HTTP/1.1 200 OK`, JSON body: `{"message":"tastebite server is running!"}`.*

### 2. Cuisine Categories:
```bash
curl -i http://localhost:5000/allData
```
*Expected: `HTTP/1.1 200 OK`, JSON array with 8 country categories.*

### 3. Recipe Catalog:
```bash
curl -i http://localhost:5000/recipeData
```
*Expected: `HTTP/1.1 200 OK`, JSON array of master chefs with nested recipe collections.*

### 4. Single Recipe / Chef Lookup:
```bash
curl -i http://localhost:5000/recipeData/0
```
*Expected: `HTTP/1.1 200 OK`, chef object for "Beasley Monroe".*

### 5. Invalid Recipe 404 Guard:
```bash
curl -i http://localhost:5000/recipeData/99999
```
*Expected: `HTTP/1.1 404 Not Found`, JSON body: `{"error":"Recipe not found"}`.*

---

## 3. Manual Functional QA Checklist

| Area | Test Case | Expected Behavior |
| :--- | :--- | :--- |
| **Authentication** | Sign Up with Email & Password | Creates account in Firebase, sets display name & avatar, redirects smoothly |
| **Authentication** | Google / GitHub OAuth | Opens OAuth popup window, logs user in upon consent |
| **Authentication** | Password Reset | Displays toast prompt to check email for reset link |
| **Route Protection** | Access `/recipePage` when logged out | Redirects to `/login`, preserving `/recipePage` in state |
| **Route Protection** | Login from redirect | Automatically forwards user back to `/recipePage` after login |
| **Recipe Page** | View Chef Details | Loads chef bio and renders recipe cards cleanly |
| **Favorites** | Click "Add Favorite" button | Triggers success toast alert and disables button to prevent re-clicks |
| **Blog & FAQs** | Click "Download as PDF" | Generates and initiates automatic browser download of `tastebite-faqs.pdf` |
| **Responsive UI** | Mobile Viewport (< 640px) | Navigation collapses into mobile slide-out drawer; grids stack gracefully |
| **Theme** | Visual Aesthetic | Dark slate background (`#0f172a`) with amber gold highlights renders consistently |
