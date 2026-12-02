# 🍽️ Recipe Finder

A simple and interactive Recipe Finder web application that helps users discover recipes by searching for their favorite dishes. It fetches recipe information from **TheMealDB API** and displays ingredients, measurements, cooking instructions, and video tutorials.

## ✨ Features

- 🔍 **Recipe Search:** Search for recipes using dish names.
- 🍲 **Recipe Details:** View detailed information about matching recipes.
- 🥗 **Ingredients & Measurements:** Get the ingredients and their required quantities.
- 🌍 **Cuisine Information:** Explore the recipe category and cuisine area.
- 👨‍🍳 **Cooking Instructions:** Follow step-by-step cooking instructions.
- 🎥 **Video Tutorials:** Watch available recipe tutorials on YouTube.
- ⚡ **Real-time API Integration:** Fetch recipe information directly from TheMealDB API.
- ⌨️ **Enter Key Support:** Search recipes by pressing Enter.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and layout |
| JavaScript (ES6+) | Application logic and API integration |
| TheMealDB API | Recipe data and information |

## 📸 How It Works

1. Open the Recipe Finder application.
2. Enter a dish name in the search box.
3. Click the Search button or press Enter.
4. The application fetches matching recipe data from TheMealDB API.
5. View the recipe image, category, cuisine, ingredients, measurements, and cooking instructions.
6. Watch the available YouTube cooking tutorial.

## 📂 Project Structure

```text
recipe-finder/
│
├── index.html       # Main HTML structure
├── style.css        # Application styling
├── script.js        # JavaScript logic and API integration
└── README.md        # Project documentation
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/tripathishivam1411/recipe-finder.git
```

### 2. Navigate to the project directory

```bash
cd recipe-finder
```

### 3. Run the application

Open `index.html` directly in your browser.

Alternatively, use the **Live Server** extension in Visual Studio Code.

No package installation or build process is required.

## 🔗 API Used

This project uses the free recipe database API:

**TheMealDB API**

API endpoint:

```text
https://www.themealdb.com/api/json/v1/1/search.php?s={query}
```

The API provides recipe information, including:

- Meal name
- Recipe image
- Category
- Cuisine area
- Ingredients
- Measurements
- Cooking instructions
- YouTube tutorial link (when available)

API Documentation: https://www.themealdb.com/api.php

## ⚠️ Error Handling

The application handles common search scenarios:

- Empty search input.
- No matching recipes found.
- API request failures.
- Network-related errors.

## 🔮 Future Improvements

Potential enhancements for future versions:

- Display multiple matching recipes.
- Add recipe filtering by category and cuisine.
- Implement favorite recipes.
- Add detailed recipe pages.
- Improve mobile responsiveness.
- Add a loading animation.
- Introduce dietary preference filters.

## 👨‍💻 Author

**Shivam Tripathi**

B.Tech Computer Science & Engineering Student

- GitHub: https://github.com/tripathishivam1411
- LinkedIn: https://www.linkedin.com/in/shivam-tripathi-442096308/

## ⭐ Support

If you find this project useful, consider giving it a star ⭐ on GitHub.

---

*Built with HTML, CSS, JavaScript, and TheMealDB API.*
