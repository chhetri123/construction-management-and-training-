const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    full_name: { type: String },
    email: { type: String },
    phone: { type: String },
    subject: { type: String },
    message: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
