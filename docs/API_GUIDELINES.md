# TasteBite - API Guidelines & Endpoint Reference

This document outlines the REST API architecture, HTTP status conventions, JSON response schemas, and error-handling standards implemented in **TasteBite Server**.

---

## 1. Base Configuration

* **Default Local Port**: `5000`
* **Local Base URL**: `http://localhost:5000`
* **Production Base URL**: `https://taste-bite-server.vercel.app` (configured dynamically via `VITE_API_URL`)
* **Content-Type**: `application/json; charset=utf-8`

---

## 2. Global Middleware Pipeline

All incoming HTTP requests pass through the following processing sequence:

1. **CORS Middleware**: Allows requests originating from the client SPA.
2. **Body Parser**: `express.json()` automatically parses JSON payloads.
3. **Route Handlers**: Direct routing to service controllers and dataset matches.
4. **404 Catch-All Handler**: Traps any unhandled endpoints and returns a standardized JSON 404 response.
5. **Global Error Handler**: Catches uncaught runtime exceptions and returns a 500 status code with a safe JSON payload.

---

## 3. Endpoints Specification

### 1. Root / Health Status
* **Endpoint**: `GET /`
* **Access**: Public
* **Description**: Verifies that the API service is alive and healthy.
* **Response (200 OK)**:
  ```json
  {
    "message": "tastebite server is running!"
  }
  ```

---

### 2. Country Categories & Cuisine Collections
* **Endpoint**: `GET /allData`
* **Access**: Public
* **Description**: Returns all regional cuisine categories along with chef summaries.
* **Response (200 OK)**:
  ```json
  [
    {
      "_id": "6450b09f18b29e146ec20672",
      "country": "Bangladeshi",
      "food_img": "https://imgpile.com/images/DckgdR.jpg",
      "chef": [
        {
          "id": 0,
          "name": "Beasley Monroe",
          "img": "https://imgpile.com/images/Dc0ToF.jpg",
          "experience": 5,
          "recipe": 22,
          "likes": 200
        }
      ]
    }
  ]
  ```

---

### 3. All Recipes & Chefs List
* **Endpoint**: `GET /recipeData`
* **Access**: Public (Consumed by `/recipePage` loader)
* **Description**: Returns the comprehensive dataset of master chefs, their detailed biographies, and full recipe catalogs.
* **Response (200 OK)**:
  ```json
  [
    {
      "id": 0,
      "name": "Beasley Monroe",
      "img": "https://imgpile.com/images/Dc0ToF.jpg",
      "experience": 5,
      "recipe": 22,
      "likes": 200,
      "about": "Introducing Beasley Monroe, a culinary artist...",
      "recipeList": [
        {
          "id": 0,
          "name": "Spaghetti with Tomato Sauce",
          "img": "https://imgpile.com/images/DcfCJN.jpg",
          "ingredients": [
            "1 pound spaghetti",
            "2 tablespoons olive oil",
            "1 onion, chopped",
            "2 cloves garlic, minced",
            "1 can crushed tomatoes"
          ],
          "method": "Cook spaghetti in a large pot of boiling salted water...",
          "ratings": 4.5
        }
      ]
    }
  ]
  ```

---

### 4. Single Recipe Details by Chef ID
* **Endpoint**: `GET /recipeData/:id`
* **Access**: Public (Consumed by `/recipePage/:id` protected loader)
* **Parameters**:
  - `id` (string / number, required): Target chef/recipe collection identifier.
* **Success Response (200 OK)**:
  ```json
  {
    "id": 0,
    "name": "Beasley Monroe",
    "img": "https://imgpile.com/images/Dc0ToF.jpg",
    "experience": 5,
    "recipe": 22,
    "likes": 200,
    "about": "Chef biography...",
    "recipeList": [...]
  }
  ```
* **Failure Response (404 Not Found)**:
  ```json
  {
    "error": "Recipe not found"
  }
  ```

---

## 4. Error Responses Schema

All errors follow a unified JSON payload shape:

```json
{
  "error": "Descriptive error message"
}
```

### Standard Status Codes:
| Code | Meaning | Occurrence |
| :--- | :--- | :--- |
| `200 OK` | Request succeeded | Data queried successfully |
| `404 Not Found` | Resource not located | Non-existent recipe ID or invalid route |
| `500 Internal Server Error` | Unexpected server exception | Caught by global error middleware |
