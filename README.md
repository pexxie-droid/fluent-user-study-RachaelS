# Nourish meal planner

A React + Express + MongoDB meal-planning app with account authentication, saved meals, wellness goals, and an at-a-glance daily nutrition dashboard.

## Run locally

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and a secure `JWT_SECRET`.
2. Install packages: `npm install`
3. Start the API in one terminal: `npm run server`
4. Start the React app in a second terminal: `npm run dev`

Open the URL Vite prints (normally `http://localhost:5173`).

## MongoDB collections

- `users`: name, email, hashed password, selected goal, saved meals, and daily plans.
- `meals`: name, category, calories, protein, carbs, fats, optional image, and tags.

Add meals to the `meals` collection using your preferred MongoDB client. Their shape should resemble:

```json
{
  "name": "Grilled Chicken Bowl",
  "category": "Lunch",
  "calories": 540,
  "protein": 48,
  "carbs": 55,
  "fats": 14,
  "tags": ["High protein", "Gluten free"]
}
```

The planner supports four adjustable lifestyles: **Build & bulk**, **Light & lean**, **Balanced living**, and **Endurance**. Each has distinct daily calorie and protein targets.
