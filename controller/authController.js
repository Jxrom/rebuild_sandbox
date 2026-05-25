const { registerUser, loginUser } = require("../services/authService");

const registerController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    await registerUser(email, password);

    return res.status(201).json({
      message: "User created",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

const loginController = async (req, res) => {
  try {
    // Receive email and password
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // If valid, return a token
    const token = await loginUser(email, password);

    return res.status(200).json({
      message: "Login successful",
      token: token,
    });
  } catch (err) {
    console.error(err);

    if (err.status) {
      res.status(err.status).json({ message: err.message });
    } else {
      res.status(500).json({ message: "server error" });
    }
  }
};

module.exports = {
  registerController,
  loginController,
};
