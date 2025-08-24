const catchAsync = require("../utils/catchAsync");
const constructionSchema = require("../model/ConstructionSchema");
const { success, error } = require("../utils/responseHandler");
const Pagination = require("../utils/Pagination");

const addWorker = catchAsync(async (req, res) => {
  const { type } = req.params;
  const workerData = req.body;

  if (!["potential", "current"].includes(type)) {
    return error(
      res,
      400,
      "Worker type must be either 'potential' or 'current'"
    );
  }

  const existingWorker = await constructionSchema.findOne({
    email: workerData.email,
  });

  if (existingWorker) {
    return error(
      res,
      403,
      "A construction worker with this email already exists."
    );
  }

  const newConstruction = new constructionSchema({
    ...workerData,
    type,
  });

  await newConstruction.save();

  success(res, 200, "Construction worker added successfully", newConstruction);
});

const currentFiles = catchAsync(async (req, res) => {
  const files = req.files;

  if (!files || Object.keys(files).length === 0) {
    return error(res, 400, "No files uploaded");
  }

  const image = files?.image?.[0]?.filename
    ? `/uploads/${files.image[0].filename}`
    : null;
  const citizenship_passport =
    files?.citizenship_passport?.map((file) => `/uploads/${file.filename}`) ||
    [];
  const construction_work_registration = files
    ?.construction_work_registration?.[0]?.filename
    ? `/uploads/${files.construction_work_registration[0].filename}`
    : null;
  const safety_card = files?.safety_card?.[0]?.filename
    ? `/uploads/${files.safety_card[0].filename}`
    : null;
  const trade_card = files?.trade_card?.[0]?.filename
    ? `/uploads/${files.trade_card[0].filename}`
    : null;
  const skills_certificates =
    files?.skills_certificates?.map((file) => `/uploads/${file.filename}`) ||
    [];

  success(res, 200, "Files uploaded successfully", {
    image,
    citizenship_passport,
    construction_work_registration,
    safety_card,
    trade_card,
    skills_certificates,
  });
});

const potentialFiles = catchAsync(async (req, res) => {
  const files = req.files;

  if (!files || Object.keys(files).length === 0) {
    return error(res, 400, "No files uploaded");
  }

  const image = files?.image?.[0]?.filename
    ? `/uploads/${files.image[0].filename}`
    : null;
  const construction_work_registration = files
    ?.construction_work_registration?.[0]?.filename
    ? `/uploads/${files.construction_work_registration[0].filename}`
    : null;
  const safety_card = files?.safety_card?.[0]?.filename
    ? `/uploads/${files.safety_card[0].filename}`
    : null;
  const trade_card = files?.trade_card?.[0]?.filename
    ? `/uploads/${files.trade_card[0].filename}`
    : null;

  success(res, 200, "Files uploaded successfully", {
    image,
    construction_work_registration,
    safety_card,
    trade_card,
  });
});

const getAllWorkers = catchAsync(async (req, res) => {
  const { type } = req.params;

  const pagination = new Pagination(constructionSchema, req.query)
    .addFilters(["type"])
    .addSelect(
      "full_name worker_role home_number image experience_years current_address"
    );

  // Set the type filter manually since it comes from params, not query
  pagination.query.type = type;

  const result = await pagination.exec();

  if (!result.data || result.data.length === 0) {
    return error(res, 404, `No ${type} workers found for this type`);
  }

  success(res, 200, `${type} workers retrieved successfully`, {
    workers: result.data,
    pagination: result.pagination,
  });
});

const workerDetails = catchAsync(async (req, res) => {
  const { id } = req.params;

  const worker = await constructionSchema.findById(id);

  if (!worker) {
    return error(res, 404, "Worker not found");
  }

  success(res, 200, "Worker details retrieved successfully", worker);
});

const updateWorker = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const updatedWorker = await constructionSchema.findByIdAndUpdate(
    id,
    updateData,
    { new: true }
  );
  if (!updatedWorker) {
    return error(res, 404, "Worker not found");
  }
  success(res, 200, "Worker updated successfully", updatedWorker);
});

const deleteWorker = catchAsync(async (req, res) => {
  const { id } = req.params;

  const deletedWorker = await constructionSchema.findByIdAndDelete(id);
  if (!deletedWorker) {
    return error(res, 404, "Worker not found");
  }
  success(res, 200, "Worker deleted successfully", deletedWorker);
});

module.exports = {
  addWorker,
  currentFiles,
  potentialFiles,
  getAllWorkers,
  workerDetails,
  updateWorker,
  deleteWorker,
};
