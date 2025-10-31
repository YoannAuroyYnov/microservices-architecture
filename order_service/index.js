import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { router } from "./routes/index.js";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5001;

const allowedOrigins = ["http://localhost:5002", process.env.CORS_ORIGIN];

app.use(
  cors({
    origin: function (origin, callback) {
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error("Accès CORS refusé"));
      }
    },
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/orders", router);

app.listen(PORT, () => {
  console.log(`🚀 [ORDER] service is running on http://localhost:${PORT}`);
});
