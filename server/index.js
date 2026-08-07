import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from the Node.js server!" });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
