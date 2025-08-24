const mongoose = require("mongoose");

const GallerySchema = new mongoose.Schema(
  {
    titleImage: String,
    training: [{ type: String }],
    construction: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Gallery", GallerySchema);
