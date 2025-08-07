import { Router } from "express";

import productController from "../../controllers/product.controller.js";
import { authenticateToken } from "../../middlewares/authenticate.js";

const router = Router();

router.get("/", authenticateToken, productController.getProducts);
router.post("/", authenticateToken, productController.addProduct);
router.delete("/:id", authenticateToken, productController.deleteProduct);

export default router;
