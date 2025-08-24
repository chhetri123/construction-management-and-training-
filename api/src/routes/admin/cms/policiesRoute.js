const express = require("express");
const policiesRouter = express.Router();
const {
  // Terms and Conditions
  createOrUpdateTermsAndConditions,
  getTermsAndConditions,
  deleteTermsAndConditions,

  // Policies
  createOrUpdatePolicies,
  getPolicies,
  deletePolicy,

  // FAQs
  createAndUpdateFAQ,
  getFAQs,
  deleteFAQ,
  createOrUpdateContactUs,
  getContactUs,
  deleteContactUs,

  // NEWS
  addNews,
  removeNews,
  updateNews,
  getAllNews,
  getNews,
  imageUpload,
} = require("../../../controllers/cms/policiesController");

const { auth } = require("../../../middleware/authMiddleware");
const authorize = require("../../../middleware/authorize");
const { newsUpload } = require("../../../middleware/upload");

// ================== TERMS AND CONDITIONS ROUTES ==================

// Create or update terms and conditions
policiesRouter.post(
  "/terms-and-conditions",
  auth,
  authorize("admin"),
  createOrUpdateTermsAndConditions
);

// Get terms and conditions (admin view)
policiesRouter.get(
  "/terms-and-conditions",
  auth,
  authorize("admin"),
  getTermsAndConditions
);

// Delete terms and conditions
policiesRouter.delete(
  "/terms-and-conditions",
  auth,
  authorize("admin"),
  deleteTermsAndConditions
);

// ================== POLICIES ROUTES ==================

// Create a new policy
policiesRouter.post(
  "/policies",
  auth,
  authorize("admin"),
  createOrUpdatePolicies
);

policiesRouter.get("/policies", auth, authorize("admin"), getPolicies);
policiesRouter.delete("/policies/:id", auth, authorize("admin"), deletePolicy);

// ================== FAQs ROUTES ==================

// Create a new FAQ
policiesRouter.post("/faqs", auth, authorize("admin"), createAndUpdateFAQ);
policiesRouter.get("/faqs", auth, authorize("admin"), getFAQs);
policiesRouter.delete("/faqs", auth, authorize("admin"), deleteFAQ);

// ================== CONTACT US ROUTES ==================
policiesRouter.post(
  "/contact-us",
  auth,
  authorize("admin"),
  createOrUpdateContactUs
);
policiesRouter.get("/contact-us", auth, authorize("admin"), getContactUs);
policiesRouter.delete("/contact-us", auth, authorize("admin"), deleteContactUs);

// ================== LATEST NEWS ROUTES ==================

policiesRouter.post("/news", auth, authorize("admin"), addNews);
policiesRouter.post(
  "/news/upload",
  auth,
  authorize("admin"),
  newsUpload,
  imageUpload
);
policiesRouter.delete("/news/:id", auth, authorize("admin"), removeNews);
policiesRouter.put("/news/:id", auth, authorize("admin"), updateNews);
policiesRouter.get("/news", auth, authorize("admin"), getAllNews);
policiesRouter.get("/news/:id", auth, authorize("admin"), getNews);

module.exports = policiesRouter;
