const jobSchema = require("../model/JobSchema");
const catchAsync = require("../utils/catchAsync");
const Pagination = require("../utils/Pagination");
const { error, success } = require("../utils/responseHandler");

const addJob = catchAsync(async (req, res) => {
  const { title } = req.body;

  const existingJob = await jobSchema.findOne({ title });

  if (existingJob) {
    return error(res, 403, "Job already exist");
  }

  const newJob = new jobSchema(req.body);

  await newJob.save();

  success(res, 200, "Job added successfully", newJob);
});

const imageUpload = catchAsync(async (req, res) => {
  const file = req.file;
  if (file) {
    const image = `uploads/jobs/${file.filename}`;
    return success(res, 200, "Image uploaded successfully", { image });
  }
  return error(res, 400, "Failed to upload file");
});

const editJob = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  if (!updates || Object.keys(updates).length === 0) {
    return error(res, 400, "No Data available to update");
  }

  const updatedData = await jobSchema.findByIdAndUpdate(id, {
    $set: updates,
  });

  if (!updatedData) {
    return error(res, 404, "Job data is invalid");
  }

  success(res, 200, "Job updated successfully", updatedData);
});

const delJob = catchAsync(async (req, res) => {
  const { id } = req.params;

  const jobData = await jobSchema.findByIdAndDelete(id);

  if (!jobData) {
    return error(res, 404, "Job Not Found !");
  }

  success(res, 200, "Job Deleted Successfully", jobData);
});

const getAllJob = catchAsync(async (req, res) => {
  const pagination = new Pagination(jobSchema, req.query);
  const result = await pagination.addFilters(["status"]).exec();
  success(res, 200, "Jobs fetched!", result);
});

const getJobDetail = catchAsync(async (req, res) => {
  const { id } = req.params;
  const data = await jobSchema.findById(id);

  if (!data) {
    return error(res, 404, "Data Not Found");
  }
  success(res, 200, "Job Details", data);
});

//PUBLIC ACCESS

const fetchPublicJobDetail = catchAsync(async (req, res) => {
  const { id } = req.params;
  const data = await jobSchema.findById(id);

  if (!data || data.status !== "active") {
    return error(res, 404, "Data Not Found or Inactive");
  }
  success(res, 200, "Job Details", {
    job: data,
  });
});

const getAllPublicJob = catchAsync(async (req, res) => {
  const data = await jobSchema.find({ status: "active" });
  if (!data || data.length === 0) {
    return error(res, 404, "No active Jobs found!");
  }

  success(res, 200, "Jobs fetched!", { jobs: data });
});

module.exports = {
  addJob,
  imageUpload,
  editJob,
  delJob,
  getAllJob,
  getJobDetail,
  getAllPublicJob,
  fetchPublicJobDetail,
};
