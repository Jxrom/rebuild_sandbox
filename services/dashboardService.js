const User = require("../models/User");

const getUser = async (id) => {
  const user = await User.findById(id).select("email");

  return user;
};

module.exports = {
  getUser,
};
