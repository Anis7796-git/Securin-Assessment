// src/components/Filters.js
import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Stack,
  Typography,
} from "@mui/material";

const Filters = ({ filters, setFilters, onApply }) => {
  const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];
  const cuisines = ["All", "Indian", "Italian", "Mexican", "Chinese"];
  const diets = ["All", "Vegetarian", "Vegan", "Keto", "Paleo"];
  const difficulties = ["All", "Easy", "Medium", "Hard"];

  const handleChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Box
      sx={{
        p: 2,
        border: "1px solid #ddd",
        borderRadius: 2,
        mb: 2,
        backgroundColor: "#fafafa",
      }}
    >
      <Typography variant="h6" gutterBottom>
        Filters
      </Typography>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        {/* Category Filter */}
        <TextField
          select
          label="Category"
          value={filters.category || "All"}
          onChange={(e) => handleChange("category", e.target.value)}
          size="small"
        >
          {categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>

        {/* Cuisine Filter */}
        <TextField
          select
          label="Cuisine"
          value={filters.cuisine || "All"}
          onChange={(e) => handleChange("cuisine", e.target.value)}
          size="small"
        >
          {cuisines.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>

        {/* Diet Filter */}
        <TextField
          select
          label="Diet"
          value={filters.diet || "All"}
          onChange={(e) => handleChange("diet", e.target.value)}
          size="small"
        >
          {diets.map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </TextField>

        {/* Difficulty Filter */}
        <TextField
          select
          label="Difficulty"
          value={filters.difficulty || "All"}
          onChange={(e) => handleChange("difficulty", e.target.value)}
          size="small"
        >
          {difficulties.map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      {/* Apply Button */}
      <Box mt={2}>
        <Button
          variant="contained"
          color="primary"
          onClick={onApply}
        >
          Apply Filters
        </Button>
      </Box>
    </Box>
  );
};

export default Filters;
