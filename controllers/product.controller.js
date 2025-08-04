import Product from "../models/product.model.js";
import { authenticateToken } from "../middlewares/authenticate.js";
import { config } from "../config.js";
import jwt from "jsonwebtoken";

const productController = {};

productController.getProducts = async (req, res) => {
  try {
    const user = req.user;

    console.log(user);
    const products = await Product.findAll({ where: { userId: user.id } });

    return res.json({ msg: "All products", data: products });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

productController.addProduct = async (req, res) => {
  const { name, category, price, stock, dateAdded } = req.body;

  const newProduct = {
    name,
    category,
    price,
    stock,
    // date_added: dateAdded,
  };

  try {
    const user = req.user;

    const product = await Product.create({
      ...newProduct,
      userId: user.id,
    });

    return res.status(201).json({ msg: "Product created", data: product });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

productController.deleteProduct = async (req, res) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token no proporcionado" });

  const { id } = req.params;

  try {
    const user = jwt.verify(token, config.secret_key);

    const product = await Product.destroy({
      where: {
        id,
        userId: user.id,
      },
    });

    return res.status(200).json({ msg: "Product deleted", data: product });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

export default productController;
