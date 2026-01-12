export async function fetchRecipes() {
  const response = await fetch("http://127.0.0.1:8000/recipes");
  if (!response.ok) {
    throw new Error("Failed to fetch recipes");
  }
  return response.json();
}
