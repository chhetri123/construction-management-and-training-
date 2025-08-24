const { validationError } = require("../utils/responseHandler");

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    const zodErrors = error.errors.map((err) => ({
      path: err.path.join("."),
      message: err.message,
    }));
    return validationError(res, zodErrors);
  }
};

module.exports = validate;
