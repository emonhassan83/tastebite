# TasteBite - Authentication & Security Architecture

This document outlines the authentication lifecycle, provider integrations, route protection strategies, and security best practices implemented in **TasteBite**.

---

## 1. Authentication Overview

TasteBite integrates **Firebase Authentication Client SDK (v13+)** to provide robust, tokenized client-side identity management.

```mermaid
sequenceDiagram
    autonumber
    actor User as User Browser
    participant Comp as React Page / Form
    participant Auth as AuthProvider (Context)
    participant FB as Firebase Identity Service
    participant Route as PrivateRoute Guard

    User->>Comp: Submit Login / OAuth Click
    Comp->>Auth: signIn() / googleSignIn() / githubSignIn()
    Auth->>FB: Authentication Request
    FB-->>Auth: UserCredential (JWT token, profile, UID)
    Auth->>Auth: Update `user` state & persist session
    Comp->>Route: Navigate to requested route (from location.state)
    Route-->>User: Render Protected Component (e.g., ChefDetails)
```

---

## 2. Supported Auth Providers

TasteBite supports three distinct authentication pathways defined in [`AuthProvider.jsx`](file:///d:/Level%202%20Dev/portfolio-project/others/taste-bite/client/src/provider/AuthProvider.jsx):

### 1. Email & Password Authentication
* **Sign Up (`createUser`)**: Creates new accounts with Firebase `createUserWithEmailAndPassword(auth, email, password)`.
* **Profile Synchronization (`updateProfile`)**: Attaches `displayName` and `photoURL` immediately following user registration.
* **Sign In (`signIn`)**: Validates credentials via `signInWithEmailAndPassword(auth, email, password)`.
* **Password Recovery (`resetPassword`)**: Sends password reset links via `sendPasswordResetEmail(auth, email)`.

### 2. Google OAuth
* Uses `GoogleAuthProvider` with `signInWithPopup(auth, googleProvider)`.
* Automatically retrieves verified email, avatar, and display name.

### 3. GitHub OAuth
* Uses `GithubAuthProvider` with `signInWithPopup(auth, githubProvider)`.
* Supports quick single-click login for developers and technical users.

---

## 3. Session Management & Observation

The user session lifecycle is maintained reactively through Firebase's native observer:

```javascript
useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
        setUser(currentUser);
        setLoading(false);
    });
    return () => unsubscribe();
}, []);
```

- When the application mounts, `loading` defaults to `true`.
- Once Firebase validates stored session credentials (from IndexedDB / localStorage), `user` is set, and `loading` changes to `false`.
- Cleanup logic terminates the listener upon unmount to eliminate memory leaks.

---

## 4. Protected Route Pattern (`PrivateRoute`)

Routes such as `/recipePage` and `/recipePage/:id` require active authentication:

```javascript
const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return <div className="loader mx-auto"></div>;
    }
    if (user) {
        return children;
    }
    return <Navigate state={{ from: location }} to="/login" replace></Navigate>;
};
```

### Destination Forwarding Flow
1. An unauthenticated user accesses `/recipePage/2`.
2. `PrivateRoute` intercepts the request, storing the target `location` inside navigation state.
3. Upon successful login in `Login.jsx`, `navigate(from, { replace: true })` seamlessly returns the user to `/recipePage/2`.

---

## 5. Security & Privacy Hardening

### Credential Sanitization (CWE-532 Compliance)
* In earlier development iterations, form credentials were being logged to the browser developer tools (`console.log(email, password)`).
* All authentication handlers in `Login.jsx` and `Register.jsx` have been sanitized to ensure sensitive strings never appear in production runtime console logs.

### Password Validation
* Registration enforces minimum password complexity:
  * Minimum 6 characters required before submission.
  * Explicit visual error feedback rendered via state toasts.

### Environment Variable Protection
* Firebase credentials (`apiKey`, `authDomain`, `projectId`, etc.) are injected via `client/.env.local` using `import.meta.env`.
* `.env.local` is strictly ignored by version control (`.gitignore`).
* A sanitized template is provided in [`client/.env.example`](file:///d:/Level%202%20Dev/portfolio-project/others/taste-bite/client/.env.example).
