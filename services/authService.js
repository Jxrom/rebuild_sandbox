const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const registerUser = async (email, password) => {
  const ifExist = await User.findOne({ email });

  if (ifExist) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({ email, password: hashedPassword });

  return user;
};

const loginUser = async (email, password) => {
  const user = await User.findOne({ email });

  if (!user) {
    const err = new Error("Invalid Credentials");
    err.status = 401;
    throw err;
  }

  const isValidCredentials = await bcrypt.compare(password, user.password);

  if (!isValidCredentials) {
    const err = new Error("Invalid Credentials");
    err.status = 401;
    throw err;
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return token;
};

module.exports = {
  registerUser,
  loginUser,
};
