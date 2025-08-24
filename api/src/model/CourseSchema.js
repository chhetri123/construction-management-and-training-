const mongoose = require("mongoose");
const slugify = require("slugify");
const { LANGUAGE, COURSE_STATUS } = require("../constraint");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String },
    slug: { type: String, unique: true },
    code: { type: String },
    language: { type: [String], enum: LANGUAGE.VALUES },
    overview: { type: String },
    description: { type: String },
    schedules: [{ type: mongoose.Schema.Types.ObjectId, ref: "Schedule" }],
    duration: { type: String },
    thumbnail_img: { type: String },
    price: { type: Number },
    isCertificateProvided: { type: Boolean },
    benefits: { type: String },
    status: {
      type: String,
      enum: COURSE_STATUS.VALUES,
      default: COURSE_STATUS.DEFAULT,
    },
    syllabus: [
      {
        title: String,
        topics: [String],
      },
    ],
  },
  { timestamps: true }
);

courseSchema.pre("save", function (next) {
  if (this.isModified("title") || !this.slug) {
    this.slug = slugify(this.title, {
      lower: true,
      strict: true,
    });
  }
  next();
});
courseSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});
module.exports = mongoose.model("Course", courseSchema);
