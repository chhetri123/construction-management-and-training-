const ApiError = require("./ApiError");
const { error } = require("./responseHandler");

const checkUserStatus = (user, res = null, throwError = false) => {
  if (!user || !user.status) {
    const message = "User status not found";
    if (throwError) {
      throw new ApiError(400, message);
    }
    if (res) {
      return error(res, 400, message);
    }
    return false;
  }

  const { status } = user;

  if (status === "banned") {
    const message = "Your account has been banned. Please contact support.";
    if (throwError) {
      throw new ApiError(403, message);
    }
    if (res) {
      return error(res, 403, message);
    }
    return false;
  }

  if (status === "deactivated") {
    const message =
      "Your account has been deactivated. Please contact support.";
    if (throwError) {
      throw new ApiError(403, message);
    }
    if (res) {
      return error(res, 403, message);
    }
    return false;
  }

  // Status is valid (active or any other allowed status)
  return true;
};

const statusMiddleware = (req, res, next) => {
  if (!req.user) {
    return error(res, 401, "User not authenticated");
  }

  const isValid = checkUserStatus(req.user, res);
  if (isValid === true) {
    next();
  }
  // If isValid is false, checkUserStatus already sent the response
};

const validateUserStatus = (user) => {
  return checkUserStatus(user, null, true);
};

module.exports = {
  checkUserStatus,
  statusMiddleware,
  validateUserStatus,
};
