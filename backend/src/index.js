import cors from "cors";
import express from "express";
import { getWelcomeMessage } from "./message.js";

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.get("/api/health", (_, res) => {
  res.json({ status: "ok" });
});

app.get("/api/message", (_, res) => {
  res.json({ message: getWelcomeMessage() });
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
