const express = require("express");
const publicPoliciesRouter = express.Router();
const {
  getTermsAndConditionsPublic,
  getPoliciesPublic,
  getFAQsPublic,
  getContactUs,
  getPublicNews,
  getPublicNewsBySlug,
} = require("../../../controllers/cms/policiesController");

publicPoliciesRouter.get("/terms-and-conditions", getTermsAndConditionsPublic);
publicPoliciesRouter.get("/policies", getPoliciesPublic);
publicPoliciesRouter.get("/latest-news", getPublicNews);
publicPoliciesRouter.get("/latest-news/:slug", getPublicNewsBySlug);
publicPoliciesRouter.get("/faqs", getFAQsPublic);
publicPoliciesRouter.get("/contact-us", getContactUs);

module.exports = publicPoliciesRouter;
