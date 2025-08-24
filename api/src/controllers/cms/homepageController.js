const catchAsync = require("../../utils/catchAsync");
const HomePage = require("../../model/cms/HomePageSchema");
const { success, error } = require("../../utils/responseHandler");

const createOraddHomePage = catchAsync(async (req, res) => {
  const existing = await HomePage.findOne();
  if (existing) {
    const updated = await HomePage.findByIdAndUpdate(existing._id, req.body, {
      new: true,
    });
    return success(res, 200, "Home page updated successfully", updated);
  } else {
    const created = await HomePage.create(req.body);
    return success(res, 201, "Home page created successfully", created);
  }
});
const uploadHomePage = catchAsync(async (req, res) => {
  const files = req.files;
  if (!files || Object.keys(files).length === 0) {
    return error(res, 400, "No files uploaded");
  }
  const bannerImages = files?.bannerImages?.[0]?.filename
    ? `/uploads/homepage/${files.bannerImages[0].filename}`
    : null;
  const clients = files?.clients?.[0]?.filename
    ? `/uploads/homepage/${files.clients[0].filename}`
    : null;
  const aboutImage = files?.aboutImage?.[0]?.filename
    ? `/uploads/homepage/${files.aboutImage[0].filename}`
    : null;
  success(res, 200, "Files uploaded successfully", {
    bannerImages,
    clients,
    aboutImage,
  });
});

const deleteHome = catchAsync(async (req, res) => {
  const homePage = await HomePage.findOneAndDelete();
  if (!homePage) {
    return error(res, 404, "Home page not found");
  }
  success(res, 200, "Home page deleted successfully");
});

const getHomePage = catchAsync(async (req, res) => {
  const homePage = await HomePage.findOne();
  success(res, 200, "Home page fetched successfully", homePage);
});
module.exports = {
  createOraddHomePage,
  deleteHome,
  getHomePage,
  uploadHomePage,
};
