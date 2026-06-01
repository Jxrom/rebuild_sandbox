const { getUser } = require("../services/dashboardService");

const dashboardController = async (req, res) => {
  const user = await getUser(req.user.id);

  return res.status(200).json({
    message: "Welcome to dashboard",
    user,
  });
};

module.exports = {
  dashboardController,
};
