require("dotenv").config();
const express = require("express");
const connect = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

// Create an instance of express
const app = express();

// This is used for Node.js to read JSONs
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/expense", expenseRoutes);

connect
  .connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(
        `Server started successfully running on port ${process.env.PORT}`,
      );
    });
  })
  .catch((err) => {
    console.error(err);
    process.exit(1); // Exit the app if the DB connection fails
  });
