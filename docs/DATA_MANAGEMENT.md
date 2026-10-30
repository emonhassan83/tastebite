# TasteBite - Data Management & Schemas

This document details the data structures, JSON storage architecture, schema definitions, and procedures for extending datasets in **TasteBite**.

---

## 1. Data Layer Overview

TasteBite uses a file-based JSON datastore located in `server/data/`:
* [`chefData.json`](file:///d:/Level%202%20Dev/portfolio-project/others/taste-bite/server/data/chefData.json): Contains regional cuisine categories, country associations, feature images, and chef rosters.
* [`recipeData.json`](file:///d:/Level%202%20Dev/portfolio-project/others/taste-bite/server/data/recipeData.json): Contains deep chef biographical information, authored dishes, ingredients lists, cooking instructions, and user ratings.

---

## 2. Schema Definitions

### 1. `CountryCategory` Entity (`chefData.json`)
```typescript
interface CountryCategory {
  _id: string;               // Unique category identifier
  country: string;           // E.g., "Bangladeshi", "Italian", "Japanese"
  food_img: string;          // Banner image URL for the cuisine
  chef: ChefSummary[];       // List of top chefs representing this cuisine
}

interface ChefSummary {
  id: number;                // Chef numeric ID (matches recipeData.json)
  name: string;              // Full name of the chef
  img: string;               // Portrait avatar URL
  experience: number;        // Years of professional experience
  recipe: number;            // Total recipe count
  likes: number;             // Community like count
}
```

### 2. `RecipeChefDetails` Entity (`recipeData.json`)
```typescript
interface RecipeChefDetails {
  id: number;                // Chef unique identifier
  name: string;              // Full name of the chef
  img: string;               // Chef portrait image URL
  experience: number;        // Years of culinary experience
  recipe: number;            // Number of signature dishes
  likes: number;             // Total appreciation likes
  about: string;             // Detailed chef biography & philosophy
  recipeList: Recipe[];      // Array of signature recipes
}

interface Recipe {
  id: number;                // Recipe identifier
  name: string;              // Name of the dish
  img: string;               // Food presentation image URL
  ingredients: string[];     // Array of required ingredients
  method: string;            // Detailed step-by-step cooking instructions
  ratings: number;           // Star rating score (e.g., 4.5, 4.8)
}
```

---

## 3. Extending the Datasets

To introduce a new chef or recipe to the platform:

1. Open `server/data/recipeData.json`:
   - Append a new JSON object conforming to the `RecipeChefDetails` schema.
   - Assign the next sequential `id` value.
2. Open `server/data/chefData.json`:
   - Append a summary entry inside the corresponding `country.chef` array.
3. Restart the server (`npm run dev`) or re-deploy to Vercel.

---

## 4. Migration Path to Relational / Document Databases

If scaling beyond JSON files:
* **MongoDB / Mongoose**: Direct 1-to-1 document model mapping. Collections: `categories`, `chefs`, `recipes`.
* **PostgreSQL / Prisma**: Normalization into relational tables:
  * `cuisines` (`id`, `country`, `food_img`)
  * `chefs` (`id`, `name`, `img`, `experience`, `likes`, `about`, `cuisine_id`)
  * `recipes` (`id`, `chef_id`, `name`, `img`, `method`, `ratings`)
  * `ingredients` (`id`, `recipe_id`, `item_text`)

