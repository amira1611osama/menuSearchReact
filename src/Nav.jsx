import { useState, useEffect } from "react";

function Nav() {
  const [category, setCategory] = useState("Beef");
  const [meals, setMeals] = useState([]);

  useEffect(() => {getApi(category)}, [category]);

  const getApi = async (menuItem) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${menuItem} `
    );
    const data = await res.json();
    setMeals(data.meals);
  };

  return (
    <div>
      <nav>
        <p>Discover delicious recipes from around the world</p>
        <select id="menu" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Beef">Beef</option>
          <option value="Chicken">Chicken</option>
          <option value="Dessert">Dessert</option>
          <option value="Lamb">Lamb</option>
          <option value="Pasta">Pasta</option>
          <option value="Pork">Pork</option>
          <option value="Miscellaneous">Miscellaneous</option>
          <option value="Side">Side</option>
          <option value="Starter">Starter</option>
          <option value="Vegan">Vegan</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Goat">Goat</option>
        </select>
      </nav>

      <div className="gridMenu">
        {meals.map((meal) => (
          <div key={meal.idMeal}
            className="card cardhover"
            onClick={(e) => {
              e.currentTarget.classList.remove("cardhover");
              e.currentTarget.classList.add("clicked");
              document.getElementById("overlay").style.display = "block";
            }}>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div id="overlay" style={{ display: "none" }}
        onClick={(e) => {
          e.currentTarget.style.display = "none";
          document.querySelectorAll(".card").forEach((item) => {
            item.classList.add("cardhover");
            item.classList.remove("clicked");
          });
        }}></div>
    </div>
  );
}

export default Nav;
