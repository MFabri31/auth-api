import { DataTypes } from "sequelize";
import { sequelize } from "../dbConnection.js";
import User from "./user.model.js";

export const Product = sequelize.define(
  "Product",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    category: {
      type: DataTypes.STRING,
    },
    price: {
      type: DataTypes.DECIMAL,
    },
    stock: {
      type: DataTypes.STRING,
    },
    // date_added: {
    //   type: DataTypes.DATE,
    // },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users", // nombre de la tabla (no del modelo)
        key: "id",
      },
    },
  },
  {
    tableName: "products",
    timestamps: false,
  }
);

export default Product;
