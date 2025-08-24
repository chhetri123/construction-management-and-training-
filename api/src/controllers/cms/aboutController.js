const AboutSchema = require("../../model/cms/AboutSchema");
const catchAsync = require("../../utils/catchAsync");
const { success, error } = require("../../utils/responseHandler");

const createOraddAboutUs = catchAsync(async (req, res) => {
  const existing = await AboutSchema.findOne();
  const { about, mission, banners, vision } = req.body;
  if (existing) {
    existing.about = about;
    existing.mission = mission;
    existing.banners = banners;
    existing.vision = vision;
    const updated = await existing.save();
    return success(res, 200, "About page updated successfully", updated);
  } else {
    const created = await AboutSchema.create(req.body);
    return success(res, 201, "About page created successfully", created);
  }
});

const aboutUpload = catchAsync(async (req, res) => {
  const files = req.files;

  if (!files || Object.keys(files).length === 0) {
    return error(res, 400, "No files uploaded");
  }
  const aboutImage = files?.aboutImage?.[0]?.filename
    ? `/uploads/about/${files.aboutImage[0].filename}`
    : null;
  const bannerImages = files?.bannerImages?.[0]?.filename
    ? `/uploads/about/${files.bannerImages[0].filename}`
    : null;

  success(res, 200, "Files Uploaded Successfully", {
    aboutImage,
    bannerImages,
  });
});

const deleteAbout = catchAsync(async (req, res) => {
  const about = await AboutSchema.findOneAndDelete();
  if (!about) {
    return error(res, 404, "About page not found");
  }
  success(res, 200, "About page deleted successfully");
});

const getAboutPage = catchAsync(async (req, res) => {
  const aboutPage = await AboutSchema.findOne();
  success(res, 200, "About Us Page fetched successfully", aboutPage);
});

module.exports = { createOraddAboutUs, aboutUpload, deleteAbout, getAboutPage };
