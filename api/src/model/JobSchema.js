const mongoose = require("mongoose");
const { WORKTYPE, WORKSTATUS } = require("../constraint");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
    work_field: { type: String },
    job_requirements: { type: String },
    salary_range: { type: String },
    type: { type: String, enum: WORKTYPE.VALUES },
    urgent: {
      type: Boolean,
      default: false,
    },
    location: String,
    status: {
      type: String,
      enum: WORKSTATUS.VALUES,
      default: WORKSTATUS.DEFAULT,
    },
    image: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Job", jobSchema);
