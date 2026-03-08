// apps/api/src/index.ts
import express from "express";
import cors from "cors";

const app = express();
const port = 4000;

// Allow frontend (Vite dev server) to call this API
// app.use(cors({
//   origin: "http://localhost:5173",
//   credentials: true,
//}));

app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  credentials: true,
}));


// Parse JSON bodies
app.use(express.json());

// Dummy "user database"
const DUMMY_USER = {
  email: "test@example.com",
  password: "password123", // DO NOT use in real apps, this is just for learning
};

// Simple login endpoint
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
    // In real life you'd set a secure cookie or JWT. For now, just say "ok".
    return res.json({ success: true, message: "Logged in!", user: { email } });
  }

  return res.status(401).json({ success: false, message: "Invalid email or password" });
});

// A protected-like route (no real auth yet, just returns a message)
app.get("/intranet", (_req, res) => {
  res.json({
    message: "Welcome to the intranet! (dummy protected content)",
  });
});

app.get("/", (_req, res) => {
  res.json({ message: "API is working!" });
});

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});
