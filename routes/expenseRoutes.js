const express = require("express");
const router = express.Router();
const middleware = require("../middleware/authMiddleware");

const {
  createExpenseController,
  getAllExpenseController,
  updateExpenseController,
  deleteExpenseController,
} = require("../controller/expenseController");

router.post("/create", middleware, createExpenseController);
router.get("/get", middleware, getAllExpenseController);
router.put("/update", middleware, updateExpenseController);
router.delete("/delete", middleware, deleteExpenseController);

module.exports = router;
