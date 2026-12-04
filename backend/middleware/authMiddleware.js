const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    // 1. Get token from request header
    const authHeader = req.headers.authorization;

    // 2. Check whether token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Not authorized. No token provided."
      });
    }

    // 3. Extract token
    const token = authHeader.split(" ")[1];

    // 4. Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // 5. Store user ID in request
    req.userId = decoded.userId;
    req.userRole = decoded.role;

    // 6. Continue to next function
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Not authorized. Invalid or expired token."
    });
  }
};

module.exports = protect;