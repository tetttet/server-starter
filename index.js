import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.json({
    message: "Express server is working!",
  });
});

// example API route
app.get("/api/users", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Turan",
    },
    {
      id: 2,
      name: "Ali",
    },
  ]);
});

// POST example
app.post("/api/users", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      error: "Name is required",
    });
  }

  res.status(201).json({
    message: "User created",
    user: {
      id: Date.now(),
      name,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});