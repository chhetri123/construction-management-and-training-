const KYCschema = require("../model/KYCschema");
const kyc = require("../services/kycService");
const ApiError = require("../utils/ApiError");
const catchAsync = require("../utils/catchAsync");
const { success, error } = require("../utils/responseHandler");
const Pagination = require("../utils/Pagination");
const UserSchema = require("../model/UserSchema");
const { STATUS } = require("../constraint/index");

const submitKYC = catchAsync(async (req, res) => {
  // Step 1: Check if user already submitted KYC
  const user = req.user;

  if (user.role !== "student") {
    return error(res, 403, "Only students need to verify KYC");
  }

  // const user = await User.findById(req.user._id);
  if (user.kyc) {
    return error(res, 400, "You have already submitted your KYC.");
  }
  // Step 2: Merge user ID into KYC data
  const mergedData = {
    ...req.body,
    user: user._id,
  };
  // Step 5: Enforce only students submit KYC

  const kycData = await kyc(mergedData);

  user.kyc = kycData._id;
  await user.save();
  success(res, 200, "KYC form submitted successfully.", { kycData });
});

const updateKyc = catchAsync(async (req, res) => {
  const user = req.user;
  if (user.role !== "student") {
    return error(res, 403, "Only students can update the KYC");
  }

  const kyc = await KYCschema.findOne({
    user: req.user._id,
    _id: req.params.kycId,
  });
  // const user = await User.findById(req.user._id);
  if (["pending", "verified"].includes(kyc.status)) {
    return error(res, 400, "You have already submitted your KYC.");
  }

  const kycData = await KYCschema.findByIdAndUpdate(kyc._id, {
    ...req.body,
    status: "pending",
  });
  await user.save();
  success(res, 200, "KYC form updated successfully.", { kycData });
});

const uploadFiles = catchAsync(async (req, res) => {
  const files = req.files;

  if (!files || Object.keys(files).length === 0) {
    throw new ApiError(400, "No files uploaded");
  }

  const passport_doc = files?.passport_doc?.[0]?.filename
    ? `/uploads/${files.passport_doc[0].filename}`
    : null;
  const proof_address_doc = files?.proof_address_doc?.[0]?.filename
    ? `/uploads/${files.proof_address_doc[0].filename}`
    : null;
  const passport_profile = files?.passport_profile?.[0]?.filename
    ? `/uploads/${files.passport_profile[0].filename}`
    : null;
  const additional_documents = files?.additional_documents
    ? files.additional_documents.map((file) =>
        file.filename ? `/uploads/${file.filename}` : null
      )
    : [];

  success(res, 200, "Document uploaded successfully", {
    passport_doc,
    proof_address_doc,
    passport_profile,
    additional_documents,
  });
});

const kycVerification = catchAsync(async (req, res) => {
  const { kycId } = req.params;
  const { status } = req.query;

  if (!STATUS.VALUES.includes(status)) {
    return error(res, 400, "Invalid status value");
  }

  const kycForm = await KYCschema.findById(kycId).populate("user");

  if (!kycForm) {
    return error(res, 404, "KYC Form not found");
  }
  if (kycForm.status === "verified" && status === "verified") {
    return error(res, 400, "KYC already verified.");
  }

  kycForm.status = status;
  kycForm.user.kyc_verified = status === "verified" ? true : false;

  await kycForm.save();
  await kycForm.user.save();

  success(res, 200, "KYC form verified successfully.", { kyc: kycForm });
});
const getKycById = catchAsync(async (req, res) => {
  const { id } = req.params;
  const kyc = await KYCschema.findById(id).populate({
    path: "user",
    select: "email role",
  });

  if (!kyc) {
    return error(res, 404, "KYC not found");
  }

  success(res, 200, "KYC fetched successfully", kyc);
});

const fetchKYCs = catchAsync(async (req, res) => {
  const { role, status } = req.query;
  const pagination = new Pagination(KYCschema, req.query)
    .addPopulate({
      path: "user",
      select: "email role",
    })
    .addSearch("legal_name")
    .addSearch("phone_no");

  // Add status filter
  if (status) {
    pagination.query.status = { $in: status.split(",") };
  } else {
    pagination.query.status = { $in: STATUS.VALUES };
  }

  const result = await pagination.exec();

  // Filter by user role if specified (post-query filtering)
  let filteredData = result.data;
  if (role) {
    filteredData = result.data.filter(
      (kyc) => kyc.user && kyc.user.role === role
    );
  }

  // Transform data to match expected format
  const transformedData = filteredData.map((kyc) => ({
    ...kyc.toObject(),
    email: kyc.user?.email,
    user: kyc.user?._id,
  }));

  success(res, 200, "KYCs fetched!", {
    results: transformedData,
    pagination: {
      ...result.pagination,
    },
  });
});

const deleteKyc = catchAsync(async (req, res) => {
  const { id } = req.params;
  const deletedKyc = await KYCschema.findByIdAndDelete(id);
  if (!deletedKyc) {
    return error(res, 404, "KYC not found");
  }

  await UserSchema.findByIdAndUpdate(deletedKyc.user, {
    $set: { kyc: null, kyc_verified: false },
  });

  success(res, 200, "KYC deleted successfully");
});

module.exports = {
  submitKYC,
  uploadFiles,
  kycVerification,
  fetchKYCs,
  deleteKyc,
  getKycById,
  updateKyc,
};
