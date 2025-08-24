const User = require("../model/UserSchema");
const { verifyToken } = require("../utils/tokenService");
const { error } = require("../utils/responseHandler");
const { checkUserStatus } = require("../utils/statusChecker");

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return error(res, 402, "Unauthorized: Invalid or missing token format");
    }

    const token = authHeader.split(" ")[1];
    if (!token || token === "null" || token === "undefined") {
      return error(res, 402, "Token not provided or invalid");
    }
    try {
      const decoded = verifyToken(token);
      const user = await User.findById(decoded.id);
      if (!user) {
        return error(res, 404, "User not found. Please sign up first!");
      }
      const statusValid = checkUserStatus(user, res);
      if (statusValid !== true) {
        return;
      }
      req.user = user;
      next();
    } catch (tokenError) {
      return error(res, 401, tokenError.message);
    }
  } catch (err) {
    return error(res, 500, err.message);
  }
};

module.exports = { auth };
