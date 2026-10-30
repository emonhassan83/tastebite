# TasteBite - Coding Standards & Architectural Rules

This document establishes the programming guidelines, conventions, component patterns, and security practices required across the **TasteBite** codebase.

---

## 1. General Principles

* **Keep It Modular**: Break down monolithic views into concise, reusable compound components (e.g., `ChefDetails` delegates to `RecipeList`).
* **Zero Vulnerability Rule**: Never install third-party packages with open critical or high CVEs. Always verify with `npm audit`.
* **Preserve Documentation Integrity**: When adding features, update the relevant architectural docs in `docs/`.

---

## 2. React & Frontend Conventions

### 1. Functional Components & Hooks
* Always author components as standard functional components with hooks (`useState`, `useEffect`, `useContext`, `useLoaderData`, `useLocation`, `useNavigate`).
* Hook calls must always sit at the top level of the component body—never inside conditional statements or loops.

### 2. Defensive Data Rendering
Never assume external API data is non-null or an array:
```jsx
// ❌ Dangerous (causes runtime crashes if data or recipeList is empty/undefined)
const { recipeList } = data;
{recipeList.map(recipe => <RecipeList key={recipe.id} recipe={recipe} />)}

// ✅ Safe & Defensive
const { recipeList = [] } = data || {};
{Array.isArray(recipeList) && recipeList.map(recipe => (
  <RecipeList key={recipe.id} singleRecipe={recipe} />
))}
```

### 3. Styling & DaisyUI Classes
* Leverage Tailwind CSS utility classes and DaisyUI component aliases (`btn`, `card`, `avatar`).
* Maintain the custom `darkfood` color palette:
  - Backgrounds: `bg-slate-900/40`, `bg-slate-900/60`, `bg-base-100` (`#0f172a`)
  - Borders: `border-slate-800/80`, `border-amber-500/30`
  - Text: `text-slate-100`, `text-slate-300`, `text-amber-400`
  - Accents: `btn-amber`, `btn-secondary`

### 4. Toast Notifications
* Global toast notifications are anchored in `MainLayout.jsx` via `<ToastContainer />`.
* Component handlers invoke toasts using `toast.success()`, `toast.error()`, or `toast()` without re-rendering local container instances.

---

## 3. Node.js & Express Conventions

### 1. Route Handlers & Input Checking
* Route parameters must be defensively coerced and validated:
```javascript
app.get('/recipeData/:id', (req, res) => {
    const id = req.params.id;
    const selectedData = recipeData.find(data => String(data.id) === String(id));
    if (!selectedData) {
        return res.status(404).json({ error: "Recipe not found" });
    }
    res.json(selectedData);
});
```

### 2. Port Binding & Environment
* Never hardcode port numbers; always fall back to environment configurations:
```javascript
const port = process.env.PORT || 5000;
```
* Guard process listening so serverless environments and test runners can import the Express app without port collisions:
```javascript
if (require.main === module) {
    app.listen(port, () => console.log(`Server running on port ${port}`));
}
module.exports = app;
```

---

## 4. Security & Privacy Rules

1. **No Plaintext Credential Logging (CWE-532)**:
   - Form inputs (`password`, `email`, tokens) must never be passed to `console.log()` or client-side telemetry.
2. **Environment Variable Isolation**:
   - Secrets must remain in `.env` / `.env.local`.
   - Never commit sensitive keys to git. Always maintain `.env.example` templates for onboarding.
