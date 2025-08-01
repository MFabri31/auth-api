import User from "../models/user.model.js";

const userController = {};

userController.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({});

    return res.json({ msg: "All users", data: users });
  } catch (error) {
    console.log(error);
  }
};

export default userController;
