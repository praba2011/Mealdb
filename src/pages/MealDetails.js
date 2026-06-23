import { useEffect, useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

function MealDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [meal, setMeal] = useState(null);

  useEffect(() => {

    fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    )
      .then((res) => res.json())
      .then((data) => setMeal(data.meals[0]));

  }, [id]);

  if (!meal) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">

      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <h1>{meal.strMeal}</h1>

      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="details-img"
      />

      <h3>Category: {meal.strCategory}</h3>

      <h3>Area: {meal.strArea}</h3>

      <p>{meal.strInstructions}</p>

      <a
        href={meal.strYoutube}
        target="_blank"
        rel="noreferrer"
      >
        Watch Recipe Video
      </a>

    </div>
  );
}

export default MealDetails;