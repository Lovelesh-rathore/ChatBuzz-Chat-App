import dotenv from "dotenv";
dotenv.config();
import express from "express";
import AuthRouter from "./src/router/authRouter.js";
import connectDB from "./src/config/db.js";
import cors from "cors";
await connectDB();
import cloudinary from "./src/config/cloudinary.js";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import UserRouter from "./src/router/userRouter.js";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

app.use("/auth", AuthRouter);
app.use("/user", UserRouter);

app.get("/", (req, res) => {
  res.json({ message: " Server connected " });
});

app.use((err , req , res , next) => {
    const message = err.message || "Internal Server Error";
    const statusCode = err.statusCode || "500";

    res.status(statusCode).json({
        message,
    });
});

const PORT = process.env.PORT || 4500;

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  try {
    await cloudinary.api.resources({ max_results: 1 });
    console.log("Cloudinary connected successfully");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
});
