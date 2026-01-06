import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/error.middleware";
import apiRoutes from "./routes/index";

const app = express();

app.use(
  cors({
    origin: "*", // tighten later - your frontend url
    credentials: true,
  })
);
app.use(express.json());

app.use("/api", apiRoutes);

// 🚨 Global error middleware (ALWAYS LAST)
app.use(errorHandler);

export default app;
