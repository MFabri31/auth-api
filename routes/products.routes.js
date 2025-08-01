import { Router } from "express";

import productController from "../controllers/product.controller.js";
import { authenticateToken } from "../middlewares/authenticate.js";

const router = Router();

router.get("/api/products", productController.getProducts);
router.post("/api/products", productController.addProduct);
router.delete("/api/products/:id", productController.deleteProduct);

export default router;
