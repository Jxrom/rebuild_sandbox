const express = require("express");
const router = express.Router();
const middleware = require("../middleware/authMiddleware");

const {
  registerController,
  loginController,
} = require("../controller/authController");

router.post("/register", registerController);
router.post("/login", loginController);

module.exports = router;
