import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { router } from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 5002;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

app.listen(PORT, () => {
  console.log(`🚀 [API] gateway is running on http://localhost:${PORT}`);
});
