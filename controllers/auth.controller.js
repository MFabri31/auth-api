import { authServices } from "../services/auth.services.js";

const authController = {};

authController.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userCreated = await authServices.register({ name, email, password });

    return res.json({ msg: "User created", data: userCreated });
  } catch (error) {
    return res
      .status(400)
      .json({ msg: error.message || "Error creating user" });
  }
};

authController.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await authServices.login({ email, password });

    if (!result) {
      return res.status(401).json({ msg: "Email or Password invalid!" });
    }

    return res.json(result);
  } catch (error) {
    return res.status(500).json({ msg: "Internal server error" });
  }
};

export default authController;
