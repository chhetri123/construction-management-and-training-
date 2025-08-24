const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  },
  { timestamps: true }
);

// Compound index for optimized bookmark lookup
bookmarkSchema.index({ user: 1, course: 1 }, { unique: true });

// Individual indexes for better query performance
bookmarkSchema.index({ user: 1 });
bookmarkSchema.index({ course: 1 });

module.exports = mongoose.model("Bookmark", bookmarkSchema);
