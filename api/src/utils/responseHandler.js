exports.success = (res, statusCode = 200, message = "Success", data = null) => {
  res.status(statusCode).json({
    status: "success",
    message,
    data,
  });
};
exports.error = (res, statusCode = 500, message = "Error", errors = null) => {
  res.status(statusCode).json({
    status: "error",
    message,
    errors,
  });
};

exports.validationError = (res, errors) => {
  res.status(400).json({
    status: "error",
    message: "Validation Error",
    errors: errors.map((error) => ({
      field: error.path || error.param,
      message: error.message,
    })),
  });
};
