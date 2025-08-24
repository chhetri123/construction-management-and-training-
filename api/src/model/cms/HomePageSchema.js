const mongoose = require("mongoose");

const HomePageSchema = new mongoose.Schema(
  {
    banner: [
      {
        bannerImage: { type: String },
        bannerSubtitle: {
          type: String,
        },
        bannerTitle: {
          type: String,
        },
        bannerDescription: {
          type: String,
        },
      },
    ],

    clients: [
      {
        type: String,
      },
    ],
    about: {
      aboutTitle: String,
      aboutDescription: String,
      aboutImage: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("HomePage", HomePageSchema);
