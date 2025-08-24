const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
}, { timestamps: true });


module.exports = mongoose.model("Testimonial", testimonialSchema);
