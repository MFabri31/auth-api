import { DataTypes } from "sequelize";
import { sequelize } from "../dbConnection.js";
import Product from "./product.model.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "users",
    timestamps: false,
  }
);

User.hasMany(Product, {
  foreignKey: "userId",
  soruceKey: "id",
});

Product.belongsTo(User, {
  foreignKey: "userId", // debe coincidir con el campo usado en `hasMany`
  targetId: "id", // alias para acceder al usuario desde un producto
});
export default User;
