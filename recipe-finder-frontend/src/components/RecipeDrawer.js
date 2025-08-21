import React from "react";
import { Drawer, Box, Typography, Table, TableBody, TableRow, TableCell } from "@mui/material";

const RecipeDrawer = ({ recipe, open, onClose }) => {
  if (!recipe) return null;

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box p={3} width={400}>
        <Typography variant="h5">{recipe.title}</Typography>
        <Typography variant="subtitle1">{recipe.cuisine}</Typography>
        <Typography variant="body1">{recipe.description}</Typography>

        <Typography variant="h6" mt={2}>Time</Typography>
        <p>Prep: {recipe.prepTime} mins | Cook: {recipe.cookTime} mins | Total: {recipe.totalTime} mins</p>

        <Typography variant="h6" mt={2}>Nutrients</Typography>
        <Table>
          <TableBody>
            {Object.entries(recipe.nutrients || {}).map(([k, v]) => (
              <TableRow key={k}>
                <TableCell>{k}</TableCell>
                <TableCell>{v}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Drawer>
  );
};

export default RecipeDrawer;
