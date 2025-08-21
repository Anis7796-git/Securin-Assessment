import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Grid, Typography, CircularProgress, Box } from "@mui/material";
import RecipeTable from "../components/RecipeTable";
import Filters from "../components/Filters";
import RecipeDrawer from "../components/RecipeDrawer";
// import '../styles/RecipePage.css'; // Assuming you have some styles

const RecipePage = () => {
  const [recipes, setRecipes] = useState([]);   // Recipes from backend
  const [loading, setLoading] = useState(true); // Loader state
  const [error, setError] = useState(null);     // Error state
  const [selectedRecipe, setSelectedRecipe] = useState(null); // For drawer
  const [filters, setFilters] = useState({ cuisine: "", difficulty: "" }); // filter state

  // Fetch recipes from backend API
  useEffect(() => {
    fetchRecipes();
  }, [filters]);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError(null);

      // Example API: http://localhost:8080/api/recipes?cuisine=Indian&difficulty=Easy
      const response = await axios.get("http://localhost:8080/api/recipes", {
        params: {
          cuisine: filters.cuisine,
          difficulty: filters.difficulty
        }
      });

      setRecipes(response.data); // Set API data
    } catch (err) {
      setError("Failed to fetch recipes");
    } finally {
      setLoading(false);
    }
  };

  // Handle row click → open drawer
  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  // Close drawer
  const handleDrawerClose = () => {
    setSelectedRecipe(null);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        🍲 Recipe Finder
      </Typography>

      {/* Filters Section */}
      <Filters filters={filters} setFilters={setFilters} onApply={fetchRecipes} // this calls API again with new filters
/>

      {/* Loader / Error Handling */}
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <Grid container spacing={3} mt={2}>
          <Grid item xs={12}>
            {/* Recipe Table */}
            <RecipeTable recipes={recipes} onRecipeClick={handleRecipeClick} />
          </Grid>
        </Grid>
      )}

      {/* Drawer */}
      <RecipeDrawer
        open={Boolean(selectedRecipe)}
        recipe={selectedRecipe}
        onClose={handleDrawerClose}
      />
    </Container>
  );
};

export default RecipePage;
