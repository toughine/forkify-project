🍽️ Forkify – Recipe Application

A modern JavaScript recipe application built with MVC architecture.
This project is based on the Forkify application and extended with additional features like a shopping cart and improved bookmarks handling.

🚀 Features

🔎 Search recipes by keyword

📄 View detailed recipe information

➕ Update servings dynamically

⭐ Add / remove bookmarks (persisted in localStorage)

🛒 Shopping cart for ingredients

➕ Add custom recipes

📑 Pagination for search results

⚡ Smooth UI updates without full re-render

🏗️ Architecture

This project follows the MVC (Model-View-Controller) pattern:

Model → Handles application state and API calls

View → Responsible for UI rendering

Controller → Connects Model and View

Controllers are separated for better modularity:

recipeController

shoppingCartController

main control.js

🛠️ Technologies Used

JavaScript (ES6+)

Parcel (bundler)

MVC Architecture

localStorage for persistence

Forkify API 'https://forkify-api.jonas.io/api/v2/recipes/'
