const jwt = require("jsonwebtoken");
const config = require("../config/index");

const generateToken = (user) => {
  if (!user?._id) {
    throw new Error("User ID is required for token generation");
  }
  const payload = {
    id: user._id,
    role: user.role,
    provider: user.provider,
    iat: Math.floor(Date.now() / 1000),
  };

  const options = {
    expiresIn: config.jwt.expiresIn,
    issuer: config.jwt.issuer,
    audience: config.jwt.audience || "asiaventures-api",
    subject: user._id.toString(),
  };

  try {
    return jwt.sign(payload, config.jwt.secret, options);
  } catch (error) {
    throw new Error("Error generating token: " + error.message);
  }
};

const verifyToken = (token) => {
  try {
    const options = {
      issuer: config.jwt.issuer,
      audience: config.jwt.audience || "asiaventures-api",
    };

    const decoded = jwt.verify(token, config.jwt.secret, options);

    // Additional security checks
    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp <= now) {
      throw new Error("Token has expired");
    }

    if (decoded.iat > now) {
      throw new Error("Token issued in the future");
    }

    return decoded;
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new Error("Token has expired");
    }
    if (error.name === "JsonWebTokenError") {
      throw new Error("Invalid token");
    }
    throw new Error("Error verifying token: " + error.message);
  }
};

/**
 * Extract token from authorization header
 * @param {String} authHeader - Authorization header
 * @returns {String} Extracted token
 */

module.exports = {
  generateToken,
  verifyToken,
};
