import express from "express";

import { dbConnection } from "./dbConnection.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/products.routes.js";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
// app.use(morgan("combined"));
app.use(cors());
app.use(cookieParser());

dbConnection();

app.use(authRoutes);
app.use(userRoutes);
app.use(productRoutes);

const PORT = 3500;

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
