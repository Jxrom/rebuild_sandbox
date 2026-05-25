const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (err) {
    console.error("Failed to connect", err.message);
    process.exit(1);
  }
};

module.exports = {
  connectDB,
};
