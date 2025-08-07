import express from "express";

import { dbConnection } from "./dbConnection.js";
import authRoutes from "./v1/routes/auth.routes.js";
import userRoutes from "./v1/routes/user.routes.js";
import productRoutes from "./v1/routes/product.routes.js";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
// app.use(morgan("combined"));
app.use(cors());
app.use(cookieParser());

dbConnection();

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/products", productRoutes);

const PORT = 3500;

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
