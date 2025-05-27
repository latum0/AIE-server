import dotenv from "dotenv";
dotenv.config();

import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  // Retrieve the Authorization header
  const authHeader = req.header("Authorization");

  // Check that the header exists and is correctly prefixed with "Bearer "
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authorization header missing or malformed",
    });
  }

  // Extract the token from the header
  const token = authHeader.split(" ")[1];

  console.log("Token received:", token);
  console.log("Using JWT_SECRET in auth middleware:", process.env.JWT_SECRET);

  try {
    // Verify the token using the secret from your environment variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded);

    // Expect the decoded payload to have a structure like: { user: { id, role } }
    if (!decoded.user || !decoded.user.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid token payload",
      });
    }

    // Attach the user information to the request object for use in later middleware/controllers
    req.user = {
      _id: decoded.user.id,
      role: decoded.user.role,
    };

    // Proceed to the next middleware or route handler
    next();
  } catch (err) {
    console.error("Authentication error:", err);
    const message =
      err.name === "TokenExpiredError"
        ? "Session expired. Please log in again."
        : "Invalid authentication token";
    return res.status(401).json({ success: false, message });
  }
};
