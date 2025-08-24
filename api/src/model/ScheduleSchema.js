const mongoose = require("mongoose");
const { LANGUAGE } = require("../constraint");

const scheduleSchema = new mongoose.Schema({
  start_date: { type: Date },
  end_date: { type: Date },
  time: { type: String },
  capacity: { type: String },
  language: { type: String, enum: LANGUAGE.VALUES },
  tutor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  },
  enroll: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Enrollment",
    },
  ],
});

module.exports = mongoose.model("Schedule", scheduleSchema);
