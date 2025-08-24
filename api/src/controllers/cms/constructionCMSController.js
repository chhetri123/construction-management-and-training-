const {
  Home,
  About,
  Project,
  Offer,
  Testimonial,
} = require("../../model/cms/constructionCMSSchema");
const catchAsync = require("../../utils/catchAsync");
const { success, error } = require("../../utils/responseHandler");

//Home

const createOrUpdateConstructionHome = catchAsync(async (req, res) => {
  const existing = await Home.findOne();

  if (existing) {
    const updated = await Home.findByIdAndUpdate(existing._id, req.body, {
      new: true,
    });

    return success(
      res,
      200,
      "Construction HomePage Updated Successfully!",
      updated
    );
  } else {
    const created = await Home.create(req.body);
    return success(
      res,
      201,
      "Construction Homepage created successfully",
      created
    );
  }
});

const constructionHome = catchAsync(async (req, res) => {
  const file = req.file;
  if (!file) {
    return error(res, 400, "No file uploaded");
  }
  const imagePath = `/uploads/constructionHome/${file.filename}`;
  success(res, 200, "Image uploaded successfully", imagePath);
});

const getConstructionHome = catchAsync(async (req, res) => {
  const response = await Home.findOne();
  success(res, 200, "Construction  Home fetched successfully", response);
});

const deleteConstructionHome = catchAsync(async (req, res) => {
  const response = await Home.findOneAndDelete();

  if (!response) {
    return error(res, 404, "Construction Home not found");
  }
  success(res, 200, "Construction Home  deleted successfully");
});

// About

const createOrUpdateConstructionAbout = catchAsync(async (req, res) => {
  const existing = await About.findOne();

  if (existing) {
    const updated = await About.findByIdAndUpdate(existing._id, req.body, {
      new: true,
    });

    return success(
      res,
      200,
      "Construction AboutPage Updated Successfully!",
      updated
    );
  } else {
    const created = await About.create(req.body);
    return success(
      res,
      201,
      "Construction Aboutpage created successfully",
      created
    );
  }
});

const getConstructionAbout = catchAsync(async (req, res) => {
  const response = await About.findOne();
  success(res, 200, "Construction  About fetched successfully", response);
});

const deleteConstructionAbout = catchAsync(async (req, res) => {
  const response = await About.findOneAndDelete();

  if (!response) {
    return error(res, 404, "Construction About not found");
  }
  success(res, 200, "Construction About  deleted successfully");
});

//Offer
const createOrUpdateConstructionOffer = catchAsync(async (req, res) => {
  const existing = await Offer.findOne();
const {title, banners}=req.body
  if (existing) {
    existing.title= title;
    existing.banners= banners;
    const updated = await existing.save()
    return success(
      res,
      200,
      "Construction Offer Page Updated Successfully!",
      updated
    );
  } else {
    const created = await Offer.create(req.body);
    return success(
      res,
      201,
      "Construction Offer page created successfully",
      created
    );
  }
});


const constructionOffer = catchAsync(async (req, res) => {
  const files = req.files; // req.files is an array now

  if (!files || files.length === 0) {
    return error(res, 400, "No file uploaded");
  }

  const constructionOffer_image = files?.constructionOffer_image?.[0]?.filename
    ? `/uploads/constructionOffer/${files.constructionOffer_image[0].filename}`
    : null;

  success(res, 200, "Image uploaded successfully", constructionOffer_image); // send array
});


const getConstructionOffer = catchAsync(async (req, res) => {
  const response = await Offer.findOne();
  success(res, 200, "Construction  Offer fetched successfully", response);
});

const deleteConstructionOffer = catchAsync(async (req, res) => {
  const response = await Offer.findOneAndDelete();

  if (!response) {
    return error(res, 404, "Construction Offer not found");
  }
  success(res, 200, "Construction Offer  deleted successfully");
});

//Project

const createOrUpdateConstructionProject = catchAsync(async (req, res) => {
  const existing = await Project.findOne();
const {title, banners}=req.body
 if (existing) {
    existing.title= title;
    existing.banners= banners;
    const updated = await existing.save()
    return success(
      res,
      200,
      "Construction Project Page Updated Successfully!",
      updated
    );
  } else {
    const created = await Project.create(req.body);
    return success(
      res,
      201,
      "Construction Project page created successfully",
      created
    );
  }
});

const constructionProject = catchAsync(async (req, res) => {
  const files = req.files;
  if (!files) {
    return error(res, 400, "No file uploaded");
  }
 const constructionProject_image = files?.constructionProject_image?.[0]?.filename
    ? `/uploads/constructionProject/${files.constructionProject_image[0].filename}`
    : null;
  success(res, 200, "Image uploaded successfully", constructionProject_image);
});

const getConstructionProject = catchAsync(async (req, res) => {
  const response = await Project.findOne();
  success(res, 200, "Construction  Project fetched successfully", response);
});

const deleteConstructionProject = catchAsync(async (req, res) => {
  const response = await Project.findOneAndDelete();

  if (!response) {
    return error(res, 404, "Construction Project not found");
  }
  success(res, 200, "Construction Project  deleted successfully");
});

// Testimonial

const createConstructionTestimonial =catchAsync(async (req, res) => {
  const { name, position, description, image } = req.body;
  if (!name || !position || !description) {
    return error(res, 400, "All fields are required");
  }
  const testimonialData = {
    name,
    position,
    description,
    image,
  };
  const testimonial = await Testimonial.create(testimonialData);
  if (!testimonial) {
    return error(res, 500, "Failed to create testimonial");
  }
  success(res, 201, "Testimonial created successfully", testimonial);
});


const constructionTestimonial = catchAsync(async (req, res) => {
  const file = req.file;
  if (!file) {
    return error(res, 400, "No file uploaded");
  }
  const imagePath = `/uploads/constructionTestimonial/${file.filename}`;
  success(res, 200, "Image uploaded successfully", imagePath);
});

const updateConstructionTestimonial = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { name, position, description } = req.body;

  if (!name || !position || !description) {
    return error(res, 400, "All fields are required");
  }

  const testimonial = await Testimonial.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  if (!testimonial) {
    return error(res, 404, "Testimonial not found");
  }

  success(res, 200, "Testimonial updated successfully", testimonial);
});


const getConstructionTestimonial = catchAsync(async (req, res) => {
  const response = await Testimonial.find();
  success(res, 200, "Construction  Testimonial fetched successfully", response);
});

const getTestimonialDetails = catchAsync(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) {
    return error(res, 404, "Testimonial not found");
  }
  success(res, 200, "Testimonial fetched successfully", testimonial);
});

const deleteConstructionTestimonial =catchAsync(async (req, res) => {
  const { id } = req.params;

  const testimonial = await Testimonial.findByIdAndDelete(id);

  if (!testimonial) {
    return error(res, 404, "Testimonial not found");
  }

  success(res, 200, "Testimonial deleted successfully");
});

module.exports = {
  createOrUpdateConstructionHome,
  createOrUpdateConstructionAbout,
  createOrUpdateConstructionOffer,
  createOrUpdateConstructionProject,
  createConstructionTestimonial,
  getConstructionHome,
  getConstructionAbout,
  getConstructionOffer,
  getConstructionProject,
  getConstructionTestimonial,
  deleteConstructionHome,
  deleteConstructionAbout,
  deleteConstructionOffer,
  deleteConstructionProject,
  deleteConstructionTestimonial,
  getTestimonialDetails,
  constructionHome,
  updateConstructionTestimonial,
  constructionOffer,
  constructionProject,
  constructionTestimonial,
};
