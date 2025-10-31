import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { router } from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/users", router);

app.listen(PORT, () => {
  console.log(`🚀 User service is running on http://localhost:${PORT}`);
});
