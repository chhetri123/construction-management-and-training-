const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    about: {
      aboutTitle: String,
      aboutDescription: String,
      aboutImage: String,
      aboutSubtitle: String,
    },
    mission: {
      missionDescription: String,
    },
    vision: {
      visionDescription: String,
    },
    banners: [
      {
        title: String,
        description: String,
        bannerImage: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("AboutUs", aboutSchema);
