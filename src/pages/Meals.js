import { useEffect, useState } from "react";

import MealCard from "../components/MealCard";

function Meals() {

  const [meals, setMeals] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${search || "a"}`
    )
      .then((res) => res.json())
      .then((data) => setMeals(data.meals || []));

  }, [search]);

  return (
    <div className="container">

      <h1>Meals</h1>

      <input
        type="text"
        placeholder="Search by first letter"
        maxLength="1"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">

        {meals.map((meal) => (
          <MealCard
            key={meal.idMeal}
            meal={meal}
          />
        ))}

      </div>

    </div>
  );
}

export default Meals;