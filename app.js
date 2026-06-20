import dotenv from "dotenv";
dotenv.config();
import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]); // ✅ force Google DNS for Node's resolver
import mongoose from "mongoose";
import express from "express";

const app = express();
const port = process.env.PORT || 5000;

// MIDDLEWARE
app.use(express.json());

// ROUTING
import productRoutes from "./Routes/productRoutes.js";

app.use("/api/v1/", productRoutes);

// CONNECTING TO DATABASE
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Database Connected");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

connectDB();

app.listen(port, () => {
  console.log(`Server is runing on port ${port}`);
});
