import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../config.js";

export const authServices = {};

authServices.register = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) {
    throw new Error("Email already in use");
  }

  const passwordHashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: passwordHashed,
  });

  return user;
};

authServices.login = async ({ email, password }) => {
  const user = await User.findOne({
    where: {
      email,
    },
  });

  if (!user) return null;

  const passwordValidate = await bcrypt.compare(password, user.password);

  if (!passwordValidate) return null;

  const publicUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  const token = jwt.sign(publicUser, config.secret_key, {
    expiresIn: "1h",
  });

  return { token, publicUser };
};
