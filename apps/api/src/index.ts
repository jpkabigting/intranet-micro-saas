// apps/api/src/index.ts
import express from "express";

const app = express();
const port = 4000;

app.get("/", (_req, res) => {
  res.json({ message: "API is working!" });
});

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});
