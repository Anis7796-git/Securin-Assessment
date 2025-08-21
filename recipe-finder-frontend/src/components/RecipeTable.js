import React from "react";
import { Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import RatingStars from "./RatingStars";

const RecipeTable = ({ recipes, onRowClick }) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Title</TableCell>
          <TableCell>Cuisine</TableCell>
          <TableCell>Rating</TableCell>
          <TableCell>Total Time</TableCell>
          <TableCell>No. of People</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {recipes.map((r) => (
          <TableRow key={r.id} onClick={() => onRowClick(r)}>
            <TableCell>{r.title.length > 20 ? r.title.substring(0,20)+"..." : r.title}</TableCell>
            <TableCell>{r.cuisine}</TableCell>
            <TableCell><RatingStars rating={r.rating} /></TableCell>
            <TableCell>{r.totalTime} mins</TableCell>
            <TableCell>{r.people}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default RecipeTable;
