const QuotaSchema = require("../model/QuotaSchema");
const catchAsync = require("../utils/catchAsync");
const { success, error } = require("../utils/responseHandler");
const emailService = require("../services/email");
const ApiError = require("../utils/ApiError");
const { email } = require("../config/index");
const Pagination = require("../utils/Pagination");

const postQuota = catchAsync(async (req, res) => {
  const quotaData = req.body;
  const quota = new QuotaSchema(quotaData);
  await quota.save();
  success(res, 201, "Quota request submitted successfully");

  await emailService.sendNotificationEmail(email.admin_email, {
    name: "Admin",
    title: "New Quota Request",
    message:
      `A new quota request has been submitted by ${quotaData.fullName}.\n\n` +
      `Project Details:\n` +
      `- Project Types: ${quotaData.projectType.join(", ")}\n` +
      `- Estimated Budget: $${quotaData.estimatedBudget}\n` +
      `- Location: ${quotaData.location}\n` +
      `- Start Date: ${quotaData.startDate}\n\n` +
      `Contact Information:\n` +
      `- Email: ${quotaData.email}\n` +
      `- Phone: ${quotaData.countryCode}${quotaData.phoneNumber}\n\n` +
      `Additional Details:\n${quotaData.details}`,
    actionUrl: `${process.env.ADMIN_DASHBOARD_URL}/construction/quotas/${quota._id}`,
    actionText: "View Request",
  });

  await emailService.sendNotificationEmail(quotaData.email, {
    name: quotaData.fullName,
    title: "Quota Request Received",
    message:
      "Thank you for submitting your quota request. Our team will review your request and get back to you shortly.",
    actionUrl: process.env.WEBSITE_URL,
    actionText: "Visit Our Website",
  });
});

const uploadDocuments = catchAsync(async (req, res) => {
  if (!req.files || !req.files.documents) {
    throw new ApiError(400, "No documents uploaded");
  }
  const uploadedFiles = Array.isArray(req.files.documents)
    ? req.files.documents
    : [req.files.documents];

  const documentPaths = uploadedFiles.map((file) => {
    return `/uploads/quota/${file.filename}`;
  });

  success(res, 200, "Documents uploaded successfully", {
    documents: documentPaths,
  });
});

const getQuotas = catchAsync(async (req, res) => {
  const pagination = new Pagination(QuotaSchema, req.query);
  const result = await pagination.addSearch("fullName").exec();
  success(res, 200, "Quotas fetched successfully", {
    quotas: result.data,
    pagination: result.pagination,
  });
});

const getQuotaById = catchAsync(async (req, res) => {
  const quota = await QuotaSchema.findById(req.params.id);

  if (!quota) {
    return error(res, 404, "Quota request not found");
  }

  success(res, 200, "Quota fetched successfully", quota);
});

const updateQuotaStatus = catchAsync(async (req, res) => {
  const { status, adminNotes } = req.body;

  const quota = await QuotaSchema.findByIdAndUpdate(
    req.params.id,
    { status, adminNotes },
    { new: true }
  );

  if (!quota) {
    return error(res, 404, "Quota request not found");
  }

  // Send status update email to user
  await emailService.sendNotificationEmail(quota.email, {
    name: quota.fullName,
    title: "Quota Request Update",
    message: `Your quota request has been ${status}.\n\n${adminNotes || ""}`,
  });

  success(res, 200, "Quota status updated successfully", quota);
});

module.exports = {
  postQuota,
  uploadDocuments,
  getQuotas,
  getQuotaById,
  updateQuotaStatus,
};
