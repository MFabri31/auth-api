import { Router } from "express";

import productController from "../controllers/product.controller.js";
import { authenticateToken } from "../middlewares/authenticate.js";

const router = Router();

router.get("/api/products", authenticateToken, productController.getProducts);
router.post("/api/products", authenticateToken, productController.addProduct);
router.delete(
  "/api/products/:id",
  authenticateToken,
  productController.deleteProduct
);

export default router;
