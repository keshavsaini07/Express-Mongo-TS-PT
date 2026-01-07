import app from "./app";
import dotenv from "dotenv";
import { connectMongoDB } from "./config/mongo";

dotenv.config();

const PORT = process.env.PORT || 3000;

(async () => {
  await connectMongoDB();
  console.log("Database connected.");
  app.listen(PORT, () => {
    console.log("Server running on port:", PORT);
  });
})();
