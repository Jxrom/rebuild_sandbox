const Expense = require("../models/Expense");

const createExpenseService = async (category, title, value, createdBy) => {
  const result = await Expense.create({ category, title, value, createdBy });

  return result;
};

const getAllExpenseService = async (createdBy) => {
  const result = await Expense.find({ createdBy: createdBy });

  return result;
};

const updateExpenseService = async (id, category, title, value) => {
  const result = await Expense.findByIdAndUpdate(
    id,
    {
      category,
      title,
      value,
    },
    { new: true },
  );

  return result;
};

const deleteExpenseService = async (id) => {
  const result = await Expense.findByIdAndDelete(id, { new: true });

  return result;
};

module.exports = {
  createExpenseService,
  getAllExpenseService,
  updateExpenseService,
  deleteExpenseService,
};
