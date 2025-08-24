const mongoose = require("mongoose");

const ApplySchema = new mongoose.Schema(
  {
    full_name: { type: String },
    email: { type: String, unique: true },
    phone: { type: String },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
    cv: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Applicant", ApplySchema);
