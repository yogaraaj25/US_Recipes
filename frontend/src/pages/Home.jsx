import { useEffect, useState } from "react";
import { fetchRecipes } from "../api/recipeApi";
import Header from "../components/Header";
import RecipeTable from "../components/RecipeTable";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecipes()
      .then(data => {
        setRecipes(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading recipes...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <>
      <Header />
      <RecipeTable recipes={recipes} />
    </>
  );
}

export default Home;


