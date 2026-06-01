const {
  createExpenseService,
  getAllExpenseService,
  updateExpenseService,
  deleteExpenseService,
} = require("../services/expenseService");

const createExpenseController = async (req, res) => {
  try {
    const { category, title, value } = req.body;
    const createdBy = req.user.id;

    const result = await createExpenseService(
      category,
      title,
      value,
      createdBy,
    );

    return res.status(201).json({
      message: "Expense created",
      result: result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

const getAllExpenseController = async (req, res) => {
  try {
    const createdBy = req.user.id;

    const result = await getAllExpenseService(createdBy);

    return res.status(201).json({
      result: result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

const updateExpenseController = async (req, res) => {
  try {
    const { id, category, title, value } = req.body;

    const result = await updateExpenseService(id, category, title, value);

    return res.status(201).json({
      message: "Expense updated",
      result: result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

const deleteExpenseController = async (req, res) => {
  try {
    const { id } = req.body;

    const result = await deleteExpenseService(id);

    return res.status(201).json({
      message: "Expense deleted",
      result: result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createExpenseController,
  getAllExpenseController,
  updateExpenseController,
  deleteExpenseController,
};
