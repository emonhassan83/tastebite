# TasteBite - Folder Structure & Monorepo Architecture

This document describes the directory tree, architectural roles of each folder, and module layout in **TasteBite**.

---

## 1. Monorepo Directory Tree

```
taste-bite/
├── .gitignore                   # Root git exclusion rules
├── README.md                    # Main project documentation and quickstart
├── docs/                        # Complete technical architecture and specifications
│   ├── AI_SYSTEM_PROMPT.md      # Engineering context for AI pair programming
│   ├── API_GUIDELINES.md        # REST API contracts, endpoints & error formats
│   ├── ARCHITECTURE.md          # System topology & component hierarchies
│   ├── AUTHENTICATION.md        # Firebase Auth lifecycle & route protection
│   ├── CODING_RULES.md          # Code standards, patterns & defensive guidelines
│   ├── DATA_MANAGEMENT.md       # JSON schemas, entity structures & extensions
│   ├── DEPLOYMENT.md            # Production deployment guide (Firebase & Vercel)
│   ├── development.md           # Local setup guide & environment setup
│   ├── FOLDER_STRUCTURE.md      # This file
│   └── TESTING_WORKFLOW.md      # Linting, builds, testing & security audits
│
├── client/                      # Frontend Application (React 18 + Vite)
│   ├── .env.example             # Template for client environment variables
│   ├── .eslintrc.cjs            # ESLint rules and parser settings
│   ├── .firebaserc              # Firebase CLI project binding
│   ├── .gitignore               # Client-level git exclusions
│   ├── firebase.json            # Firebase Hosting configuration & rewrites
│   ├── index.html               # Main HTML entry point (daisyUI darkfood theme)
│   ├── package.json             # Client dependencies and npm scripts
│   ├── postcss.config.js        # PostCSS configuration for Tailwind
│   ├── tailwind.config.js       # Tailwind CSS & DaisyUI custom theme definitions
│   ├── vite.config.js           # Vite build pipeline & React plugin configuration
│   │
│   ├── public/                  # Static assets served as-is
│   │   └── vite.svg
│   │
│   └── src/                     # Application Source Code
│       ├── App.jsx / App.css    # Root application placeholder
│       ├── main.jsx             # React DOM root render & Provider bootstrapping
│       ├── index.css            # Tailwind directives, animations & custom scrollbars
│       │
│       ├── assets/              # Internal SVG & static icon assets
│       ├── firebase/            # Firebase SDK configuration
│       │   └── firebase.config.js
│       │
│       ├── images/              # High-resolution UI banners & OAuth provider icons
│       │   ├── banner-cake.jpg
│       │   ├── error_img.jpg
│       │   ├── github.png
│       │   ├── google.png
│       │   └── hero_element_2 (1).png
│       │
│       ├── layout/              # Application Structural Layouts
│       │   ├── MainLayout/      # Primary layout (Header + Outlet + Footer + ToastContainer)
│       │   └── BlogLayout/      # Secondary layout for reading & articles
│       │
│       ├── pages/               # Routed Page Components
│       │   ├── Home/            # Landing page compound components
│       │   │   ├── Home/        # Hero banner & section aggregator
│       │   │   ├── Category/    # Hand-picked cuisine category collection
│       │   │   ├── SingleCategory/
│       │   │   ├── ChefCard/    # Chef summary listing
│       │   │   ├── SingleChef/  # Individual chef presentation card
│       │   │   ├── SectionOne/  # Popular recipes grid
│       │   │   ├── SectionTwo/  # What's New culinary editorial section
│       │   │   └── NewsLatterSection/
│       │   ├── RecipePage/      # Master chef directory
│       │   ├── ChefDetails/     # Protected deep-dive chef bio & recipe list
│       │   ├── RecipeList/      # Individual recipe card with ratings & favorite action
│       │   ├── Blog/            # Learning articles & PDF download functionality
│       │   ├── AboutUs/         # Mission and restaurant history
│       │   ├── UserDetails/     # Authenticated user profile inspector
│       │   ├── Login/           # Multi-provider sign-in form
│       │   ├── Register/        # Account creation & profile initialization
│       │   ├── ErrorPage/       # 404 / route error boundary view
│       │   └── shared/          # Shared layout components
│       │       ├── Header/      # Responsive dark navbar & mobile slideout drawer
│       │       └── Footer/      # Culinary platform footer
│       │
│       ├── provider/            # Global React Context Providers
│       │   └── AuthProvider.jsx # Firebase user state, auth methods & listeners
│       │
│       └── routes/              # Routing Configuration & Route Guards
│           ├── Routes.jsx       # createBrowserRouter route definitions & loaders
│           └── PrivateRoute.jsx # Authentication barrier wrapper
│
└── server/                      # Backend REST API Service (Node.js + Express)
    ├── .env.example             # Template for server environment variables
    ├── .gitignore               # Server-level git exclusions
    ├── index.js                 # Express app initialization, routes & server listener
    ├── package.json             # Server dependencies and scripts
    ├── vercel.json              # Vercel serverless function deployment config
    │
    └── data/                    # Structured JSON Data Store
        ├── chefData.json        # Regional cuisine collections and chef summaries
        └── recipeData.json      # Full chef bios, recipes, ingredients & cooking methods
```

---

## 2. Architecture Conventions

1. **Separation of Concerns**:
   - `client/src/pages/` houses presentation views.
   - `client/src/provider/` encapsulates stateful authentication logic.
   - `client/src/routes/` centralizes routing logic and data loaders.
2. **Component Modularity**:
   - Components group their own `.jsx` view and corresponding `.css` module (e.g. `ChefDetails.jsx` and `ChefDetails.css`).
3. **Static File Handling**:
   - Static branding and OAuth icons are located in `client/src/images/`.
   - Dynamic food and chef pictures are served via verified high-speed CDNs.
