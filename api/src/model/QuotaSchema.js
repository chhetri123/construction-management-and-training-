const mongoose = require("mongoose");

const quotaSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    projectType: [{ type: String, required: true }],
    estimatedBudget: { type: Number, required: true },
    details: { type: String, required: true },
    fullName: { type: String, required: true },
    companyName: { type: String, required: true },
    companyLocation: { type: String, required: true },
    companyPhone: { type: String, required: true },
    companyEmail: { type: String, required: true },
    location: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    countryCode: { type: String, required: true },
    documents: [{ type: String }],
    startDate: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

quotaSchema.index({ createdAt: -1 });
quotaSchema.index({ email: 1 });

module.exports = mongoose.model("Quota", quotaSchema);
