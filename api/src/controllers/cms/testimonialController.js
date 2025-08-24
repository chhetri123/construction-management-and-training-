const catchAsync = require("../../utils/catchAsync");
const testimonialSchema = require("../../model/cms/testimonial");
const { error, success } = require("../../utils/responseHandler");

const addTestimonial = catchAsync(async (req, res) => {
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
  const testimonial = await testimonialSchema.create(testimonialData);
  if (!testimonial) {
    return error(res, 500, "Failed to create testimonial");
  }
  success(res, 201, "Testimonial created successfully", testimonial);
});

const imageUpload = catchAsync(async (req, res) => {
  const file = req.file;
  if (!file) {
    return error(res, 400, "No file uploaded");
  }
  const imagePath = `/uploads/testimonial/${file.filename}`;
  success(res, 200, "Image uploaded successfully", imagePath);
});

const removeTestimonials = catchAsync(async (req, res) => {
  const { id } = req.params;

  const testimonial = await testimonialSchema.findByIdAndDelete(id);

  if (!testimonial) {
    return error(res, 404, "Testimonial not found");
  }

  success(res, 200, "Testimonial deleted successfully");
});

const updateTestimonial = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { name, position, description } = req.body;

  if (!name || !position || !description) {
    return error(res, 400, "All fields are required");
  }

  const testimonial = await testimonialSchema.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  if (!testimonial) {
    return error(res, 404, "Testimonial not found");
  }

  success(res, 200, "Testimonial updated successfully", testimonial);
});

const getTestimonials = catchAsync(async (req, res) => {
  const testimonial = await testimonialSchema.find();
  success(res, 200, "Testimonials fetched successfully", testimonial);
});

const getTestimonial = catchAsync(async (req, res) => {
  const testimonial = await testimonialSchema.findById(req.params.id);
  if (!testimonial) {
    return error(res, 404, "Testimonial not found");
  }
  success(res, 200, "Testimonial fetched successfully", testimonial);
});
module.exports = {
  addTestimonial,
  imageUpload,
  removeTestimonials,
  updateTestimonial,
  getTestimonials,
  getTestimonial,
};
