import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../config.js";

const authController = {};

authController.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const passwordHashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: passwordHashed,
    });

    return res.json({ msg: "User created", data: user });
  } catch (error) {
    console.log(error);
  }
};

authController.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: {
        email,
      },
    });

    const passwordValidate = await bcrypt.compare(password, user.password);

    if (!(user && passwordValidate)) {
      return res.status(401).json({ msg: "Email or Password invalid!" });
    }

    const publicUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    const token = jwt.sign(publicUser, config.secret_key, {
      expiresIn: "1h",
    });

    return res.send({ token, email: user.email, name: user.name });
    // .json({ msg: "User logged", data: publicUser });
  } catch (error) {
    console.log(error);
  }
};

export default authController;
