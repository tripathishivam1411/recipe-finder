const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const recipeContainer = document.getElementById("recipeContainer");

// Function to fetch recipe data
async function getRecipe(query) {
  recipeContainer.innerHTML = "<p>🔎 Searching for recipes...</p>";

  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await response.json();

    if (!data.meals) {
      recipeContainer.innerHTML = `<p>No recipes found for "<b>${query}</b>". Try something else!</p>`;
      return;
    }

    displayRecipe(data.meals[0]); // show first recipe
  } catch (error) {
    recipeContainer.innerHTML = `<p>❌ Error fetching recipe. Please try again.</p>`;
    console.error(error);
  }
}

// Function to display recipe details
function displayRecipe(meal) {
  const ingredients = [];

  // Extract ingredients and measurements
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push(
        `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
      );
    } else break;
  }

  recipeContainer.innerHTML = `
    <div class="recipe">
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <h2>${meal.strMeal}</h2>
      <p><b>Category:</b> ${meal.strCategory}</p>
      <p><b>Area:</b> ${meal.strArea}</p>
      <div class="ingredients">
        <h3>🧂 Ingredients:</h3>
        <ul>${ingredients.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="instructions">
        <h3>👨‍🍳 Instructions:</h3>
        <p>${meal.strInstructions}</p>
      </div>
      <a href="${meal.strYoutube}" target="_blank">
        🎥 Watch Tutorial on YouTube
      </a>
    </div>
  `;
}

// Event listener for search button
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    getRecipe(query);
  } else {
    recipeContainer.innerHTML = "<p>Please enter a recipe name.</p>";
  }
});

// Optional: Trigger search with Enter key
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
