const jobSchema = require("../model/JobSchema");
const ApplySchema = require("../model/Apply");
const catchAsync = require("../utils/catchAsync");
const { error, success } = require("../utils/responseHandler");
const Applicant = require("../model/Apply");
const Pagination = require("../utils/Pagination");

//Public

const applyWork = catchAsync(async (req, res) => {
  const { full_name, email, phone, cv } = req.body;
  const { id } = req.params;

  const job = await jobSchema.findById(id);
  if (!job) {
    return error(res, 404, "Job not found");
  }
  const application = new ApplySchema({
    full_name,
    email,
    phone,
    job: job._id,
    cv,
  });
  const data = await application.save();
  await data.populate("job");

  success(res, 200, "Job Applied successfully", data);
});

const applicantCVUpload = catchAsync(async (req, res) => {
  const file = req.file;
  if (file) {
    const cv = `/uploads/cv/${file.filename}`;
    return success(res, 200, "CV uploaded successfully", { cv });
  }
  return error(res, 400, "Failed to upload CV");
});

const applicants = catchAsync(async (req, res) => {
  const pagination = new Pagination(Applicant, req.query);
  const result = await pagination.addPopulate("job").exec();
  success(res, 200, "Applicants fetched successfully", result);
});
module.exports = {
  applyWork,
  applicantCVUpload,
  applicants,
};
