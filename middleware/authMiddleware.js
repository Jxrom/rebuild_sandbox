const jwt = require("jsonwebtoken");

const verify = (req, res, next) => {
  const token = req.headers.authorization;

  // If token is missing, return
  if (!token) {
    return res.status(401).json({ message: "No access" });
  }

  try {
    // Get token from bearer
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "Access denied",
    });
  }
};

module.exports = verify;
