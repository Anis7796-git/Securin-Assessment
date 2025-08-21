import axios from "axios";

const API_BASE = "http://localhost:8080/api/recipes"; // your Spring Boot backend

export const fetchRecipes = async (page, limit, filters) => {
  const params = { page, limit, ...filters };
  const response = await axios.get(API_BASE, { params });
  return response.data;
};

export const searchRecipes = async (filters) => {
  const response = await axios.get(`${API_BASE}/search`, { params: filters });
  return response.data;
};
