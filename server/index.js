const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// Frontend (Vite) ko backend call karne ki permission
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);
app.use(express.json());

// Reusable Axios setup with TMDB Read Access Token
const tmdb = axios.create({
  baseURL: TMDB_BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}`,
    accept: "application/json",
  },
  timeout: 10000,
});

// Check route: server zinda hai ya nahi
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Plot Twist server is running" });
});

// First test route: weekly trending movies
app.get("/api/movies/trending", async (req, res) => {
  try {
    if (!process.env.TMDB_READ_TOKEN) {
      return res
        .status(500)
        .json({ error: "TMDB_READ_TOKEN missing in server/.env" });
    }

    const { data } = await tmdb.get("/trending/movie/week");
    res.json(data);
  } catch (error) {
    const status = error.response?.status || 500;
    const message =
      error.response?.data?.status_message ||
      error.message ||
      "Failed to fetch movies";
    res.status(status).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});