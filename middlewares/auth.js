import dotenv from 'dotenv';
dotenv.config();

import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'defaultDevelopmentSecret';

export const auth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authorization header missing or malformed"
    });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded.user || !decoded.user.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid token format"
      });
    }
    req.user = {
      _id: decoded.user.id,
      role: decoded.user.role
    };
    next();
  } catch (err) {
    const message =
      err.name === "TokenExpiredError"
        ? "Session expired. Please login again."
        : "Invalid authentication token";
    return res.status(401).json({ success: false, message });
  }
};
