const { Console } = require("winston/lib/winston/transports");
const {
  TermsAndConditions,
  Policies,
  FAQs,
  ContactUs,
  LatestNews,
} = require("../../model/cms/policesSchema");
const catchAsync = require("../../utils/catchAsync");
const { success, error } = require("../../utils/responseHandler");

const createOrUpdateTermsAndConditions = catchAsync(async (req, res) => {
  const existing = await TermsAndConditions.findOne();
  const { title, content, isActive } = req.body;
  if (existing) {
    existing.title = title || existing.title;
    existing.content = content || existing.content;
    existing.isActive = isActive !== undefined ? isActive : existing.isActive;
    existing.lastUpdated = new Date();

    const updated = await existing.save();
    return success(
      res,
      200,
      "Terms and Conditions updated successfully",
      updated
    );
  } else {
    const created = await TermsAndConditions.create(req.body);
    return success(
      res,
      201,
      "Terms and Conditions created successfully",
      created
    );
  }
});

const getTermsAndConditions = catchAsync(async (req, res) => {
  const termsAndConditions = await TermsAndConditions.findOne();
  success(
    res,
    200,
    "Terms and Conditions fetched successfully",
    termsAndConditions
  );
});

const getTermsAndConditionsPublic = catchAsync(async (req, res) => {
  const termsAndConditions = await TermsAndConditions.findOne({
    isActive: true,
  });
  success(
    res,
    200,
    "Terms and Conditions fetched successfully",
    termsAndConditions
  );
});

const deleteTermsAndConditions = catchAsync(async (req, res) => {
  const terms = await TermsAndConditions.findOneAndDelete();
  if (!terms) {
    return error(res, 404, "Terms and Conditions not found");
  }
  success(res, 200, "Terms and Conditions deleted successfully");
});

// ================== POLICIES CONTROLLERS ==================

const createOrUpdatePolicies = catchAsync(async (req, res) => {
  const { title, content, isActive } = req.body;
  const existing = await Policies.findOne();
  if (existing) {
    existing.title = title;
    existing.content = content;
    existing.isActive = isActive;
    existing.lastUpdated = new Date();
    const updated = await existing.save();
    return success(res, 200, "Policies updated successfully", updated);
  }

  const created = await Policies.create({
    title,
    content,
    isActive,
  });

  return success(res, 201, "Policy created successfully", created);
});

const getPolicies = catchAsync(async (req, res) => {
  const policies = await Policies.findOne();

  success(res, 200, "Policies fetched successfully", policies);
});

const getPoliciesPublic = catchAsync(async (req, res) => {
  const policies = await Policies.findOne({
    isActive: true,
  });
  success(res, 200, "Policies fetched successfully", policies);
});

const deletePolicy = catchAsync(async (req, res) => {
  await Policies.findOneAndDelete();
  success(res, 200, "Policy deleted successfully");
});

// ================== FAQs CONTROLLERS ==================

const createAndUpdateFAQ = catchAsync(async (req, res) => {
  const { title, faqs } = req.body;

  const existing = await FAQs.findOne();

  if (existing) {
    existing.title = title;
    existing.faqs = faqs;
    const updated = await existing.save();
    return success(res, 200, "Faqs updated successfully", updated);
  }
  const created = await FAQs.create({
    title,
    faqs,
  });

  return success(res, 201, "FAQ created successfully", created);
});

const getFAQsPublic = catchAsync(async (req, res) => {
  const faqs = await FAQs.findOne();
  success(res, 200, "FAQs fetched successfully", faqs);
});

const getFAQs = catchAsync(async (req, res) => {
  const faqs = await FAQs.findOne();
  success(res, 200, "FAQs fetched successfully", faqs);
});

const deleteFAQ = catchAsync(async (req, res) => {
  await FAQs.findOneAndDelete();
  success(res, 200, "FAQ deleted successfully");
});

// ================== CONTACT US CONTROLLERS ==================

const createOrUpdateContactUs = catchAsync(async (req, res) => {
  const {
    phone1,
    phone2,
    email1,
    email2,
    location,
    facebook,
    instagram,
    twitter,
    linkedin,
    youtube,
    tiktok,
  } = req.body;

  const existing = await ContactUs.findOne();
  if (existing) {
    existing.phone1 = phone1;
    existing.phone2 = phone2;
    existing.email1 = email1;
    existing.email2 = email2;
    existing.location = location;
    existing.facebook = facebook;
    existing.instagram = instagram;
    existing.twitter = twitter;
    existing.linkedin = linkedin;
    existing.youtube = youtube;
    existing.tiktok = tiktok;
    const updated = await existing.save();
    return success(res, 200, "Contact Us updated successfully", updated);
  }

  const created = await ContactUs.create({
    phone1,
    phone2,
    email1,
    email2,
    location,
    facebook,
    instagram,
    twitter,
    linkedin,
    youtube,
    tiktok,
  });

  return success(res, 201, "Contact Us created successfully", created);
});

const getContactUs = catchAsync(async (req, res) => {
  const contactUs = await ContactUs.findOne();
  success(res, 200, "Contact Us fetched successfully", contactUs);
});

const deleteContactUs = catchAsync(async (req, res) => {
  await ContactUs.findOneAndDelete();
  success(res, 200, "Contact Us deleted successfully");
});

// ================== LATEST NEWS CONTROLLERS ==================

const addNews = catchAsync(async (req, res) => {
  const { title, description, image, status } = req.body;

  if (!title || !description || !status) {
    return error(res, 400, "All fields are required!");
  }

  const newsData = {
    title,
    description,
    image,
    status,
  };

  const news = await LatestNews.create(newsData);

  if (!news) {
    return error(res, 500, "Failed to create News");
  }
  success(res, 201, "News created successfully", news);
});

const imageUpload = catchAsync(async (req, res) => {
  const file = req.file;
  if (!file) {
    return error(res, 400, "No file uploaded");
  }
  const imagePath = `/uploads/news/${file.filename}`;
  success(res, 200, "Image uploaded successfully", imagePath);
});

const removeNews = catchAsync(async (req, res) => {
  const { id } = req.params;

  const news = await LatestNews.findByIdAndDelete(id);

  if (!news) {
    return error(res, 404, "News not found");
  }

  success(res, 200, "News deleted successfully");
});

const updateNews = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { title, status, description } = req.body;

  if (!title || !status || !description) {
    return error(res, 400, "All fields are required");
  }

  const news = await LatestNews.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  if (!news) {
    return error(res, 404, "Latest News not found");
  }

  success(res, 200, "Latest News updated successfully", news);
});

const getAllNews = catchAsync(async (req, res) => {
  const news = await LatestNews.find();
  success(res, 200, "All News fetched", news);
});
const getPublicNews = catchAsync(async (req, res) => {
  const news = await LatestNews.find({
    status: "active",
  })
    .sort({ createdAt: -1 })
    .limit(3);
  success(res, 200, "All News fetched", news);
});
const getPublicNewsBySlug = catchAsync(async (req, res) => {
  const news = await LatestNews.find({
    status: "active",
    slug: req.params.slug,
  });

  success(res, 200, "News fetched", news);
});

const getNews = catchAsync(async (req, res) => {
  const news = await LatestNews.findById(req.params.id);
  if (!news) {
    return error(res, 404, "News not found");
  }
  success(res, 200, "News fetched successfully", news);
});

module.exports = {
  // Terms and Conditions
  createOrUpdateTermsAndConditions,
  getTermsAndConditions,
  getTermsAndConditionsPublic,
  deleteTermsAndConditions,

  // Policies
  createOrUpdatePolicies,
  getPolicies,
  getPoliciesPublic,
  deletePolicy,

  // FAQs
  createAndUpdateFAQ,
  getFAQs,
  deleteFAQ,
  getFAQsPublic,

  // Contact Us
  createOrUpdateContactUs,
  getContactUs,
  deleteContactUs,

  //latest news
  addNews,
  imageUpload,
  removeNews,
  updateNews,
  getAllNews,
  getNews,
  getPublicNews,
  getPublicNewsBySlug,
};
