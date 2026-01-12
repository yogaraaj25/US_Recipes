function RecipeTable({ recipes }) {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>Title</th>
          <th>Cuisine</th>
          <th>Rating</th>
          <th>Total Time</th>
        </tr>
      </thead>
      <tbody>
        {recipes.map(recipe => (
          <tr key={recipe.id}>
            <td>{recipe.title}</td>
            <td>{recipe.cuisine}</td>
            <td>{recipe.rating}</td>
            <td>{recipe.total_time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RecipeTable;


