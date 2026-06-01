const express = require("express");
const router = express.Router();
const middleware = require("../middleware/authMiddleware");

const { dashboardController } = require("../controller/dashboardController");

router.get("/welcome", middleware, dashboardController);

module.exports = router;
