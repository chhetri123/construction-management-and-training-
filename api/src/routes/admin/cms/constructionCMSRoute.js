const express = require("express");
const constructionCMSRouter = express.Router();
const {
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
  constructionHome,
  constructionOffer,
  constructionProject,
  constructionTestimonial,
  getTestimonialDetails,
  updateConstructionTestimonial,
} = require("../../../controllers/cms/constructionCMSController");
const { auth } = require("../../../middleware/authMiddleware");
const authorize = require("../../../middleware/authorize");
const {
  constructionHomeUpload,
  constructionOfferUpload,
  constructionProjectUpload,
  constructionTestimonialUpload,
} = require("../../../middleware/upload");

// ================== CMS HOME ROUTES ==================

constructionCMSRouter.post("/home",    auth,
    authorize("admin"), createOrUpdateConstructionHome);
constructionCMSRouter.post(
  "/home/upload",
    auth,
    authorize("admin"),
  constructionHomeUpload,
  constructionHome
);
constructionCMSRouter.get("/home",     auth,
    authorize("admin"), getConstructionHome);

constructionCMSRouter.delete("/home",     auth,
    authorize("admin"),deleteConstructionHome);

// ================== CMS ABOUT ROUTES ==================

constructionCMSRouter.post("/about",    auth,
    authorize("admin"), createOrUpdateConstructionAbout);

constructionCMSRouter.get("/about",    auth,
    authorize("admin"), getConstructionAbout);

constructionCMSRouter.delete("/about",    auth,
    authorize("admin"), deleteConstructionAbout);

// ================== CMS Offer ROUTES ==================

constructionCMSRouter.post("/offer",    auth,
    authorize("admin"), createOrUpdateConstructionOffer);
constructionCMSRouter.post(
  "/offer/upload",
    auth,
    authorize("admin"),
  constructionOfferUpload,
  constructionOffer
);
constructionCMSRouter.get("/offer",     auth,
    authorize("admin"), getConstructionOffer);

constructionCMSRouter.delete("/offer",    auth,
    authorize("admin"), deleteConstructionOffer);

// ================== CMS Project ROUTES ==================

constructionCMSRouter.post("/project",    auth,
    authorize("admin"),createOrUpdateConstructionProject);

constructionCMSRouter.get("/project",    auth,
    authorize("admin"), getConstructionProject);

constructionCMSRouter.delete("/project",    auth,
    authorize("admin"), deleteConstructionProject);

constructionCMSRouter.post(
  "/project/upload",     auth,
    authorize("admin"),
  constructionProjectUpload,
  constructionProject
);
// ================== CMS TESTIMONIAL ROUTES ==================

constructionCMSRouter.post(
  "/testimonial",     auth,
    authorize("admin"),
  createConstructionTestimonial
);
constructionCMSRouter.post(
  "/testimonial/upload",     auth,
    authorize("admin"),
  constructionTestimonialUpload,
  constructionTestimonial
);
constructionCMSRouter.get("/testimonial",     auth,
    authorize("admin"), getConstructionTestimonial);
constructionCMSRouter.get("/testimonial/:id",     auth,
    authorize("admin"), getTestimonialDetails);
constructionCMSRouter.put("/testimonial/:id",     auth,
    authorize("admin"), updateConstructionTestimonial);

constructionCMSRouter.delete("/testimonial/:id",     auth,
    authorize("admin"), deleteConstructionTestimonial);

module.exports = constructionCMSRouter;
