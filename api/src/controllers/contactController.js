const ContactSchema = require("../model/ContactSchema");

const catchAsync = require("../utils/catchAsync");
const { error, success } = require("../utils/responseHandler");

//Public

const postContact = catchAsync(async (req, res) => {
  const { full_name, email, phone, subject, message } = req.body;

  const application = new ContactSchema({
    full_name,
    email,
    phone,
    subject,
    message,
  });

  const data = await application.save();

  success(res, 200, "Job Applied successfully");
});

module.exports = {
  postContact,
};
