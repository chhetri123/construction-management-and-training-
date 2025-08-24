const GallerySchema = require("../../model/cms/GallerySchema");
const catchAsync = require("../../utils/catchAsync");
const { success, error } = require("../../utils/responseHandler");

const gallery = catchAsync(async (req, res) => {
  const files = req.files;
  if (!files || Object.keys(files).length === 0) {
    return error(res, 400, "No files uploaded");
  }
  const newtitleImage = files?.titleImage?.[0]?.filename
    ? `/uploads/gallery/${files.titleImage[0].filename}`
    : null;
  const newTraining =
    files?.training?.map((f) => `/uploads/gallery/${f.filename}`) || [];
  const newConstruction =
    files?.construction?.map((f) => `/uploads/gallery/${f.filename}`) || [];

  const galleryDoc = await GallerySchema.findOne();

  if (!galleryDoc) {
    const created = await GallerySchema.create({
      titleImage: newtitleImage,
      training: newTraining,
      construction: newConstruction,
    });
    return success(
      res,
      200,
      "Photos successfully uploaded in gallery",
      created
    );
  }

  if (newtitleImage) {
    galleryDoc.titleImage = newtitleImage;
  }
  galleryDoc.training = [...galleryDoc.training, ...newTraining];
  galleryDoc.construction = [...galleryDoc.construction, ...newConstruction];

  await galleryDoc.save();

  success(res, 200, "Photos successfully uploaded in gallery", galleryDoc);
});

const removeImage = catchAsync(async (req, res) => {
  const { field, imageUrl } = req.body;
  if (!["training", "construction", "titleImage"].includes(field)) {
    return error(res, 400, "Invalid field name");
  }
  const galleryDoc = await GallerySchema.findOne();
  if (!galleryDoc) return error(res, 404, "Gallery not found");

  if (field === "titleImage") {
    if (galleryDoc.titleImage === imageUrl) {
      galleryDoc.titleImage = null;
    } else {
      return error(res, 400, "Image URL not found in titleImage");
    }
  } else {
    galleryDoc[field] = galleryDoc[field].filter((img) => img !== imageUrl);
  }

  await galleryDoc.save();

  success(res, 200, "Image removed successfully", galleryDoc);
});

const getGallery = catchAsync(async (req, res) => {
  const gallery = await GallerySchema.findOne();
  success(res, 200, "Gallery fetched successfully", gallery);
});

module.exports = { gallery, removeImage, getGallery };
