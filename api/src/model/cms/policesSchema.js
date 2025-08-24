const mongoose = require("mongoose");
const slugify = require("slugify");
const { WORKSTATUS } = require("../../constraint");

// Terms and Conditions Schema
const TermsAndConditionsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      default: "Terms and Conditions",
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
    content: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Policies Schema
const PoliciesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// FAQs Schema
const FAQsSchema = new mongoose.Schema(
  {
    title: String,
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ContactUsSchema = new mongoose.Schema(
  {
    phone1: String,
    phone2: String,
    email1: {
      type: String,
    },
    email2: {
      type: String,
    },
    location: String,
    facebook: {
      type: String,
    },
    instagram: {
      type: String,
    },
    twitter: {
      type: String,
    },
    linkedin: {
      type: String,
    },
    youtube: {
      type: String,
    },
    tiktok: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const latestNewsSchema = new mongoose.Schema(
  {
    title: String,
    slug: { type: String, unique: true },
    image: String,
    status: {
      type: String,
      enum: WORKSTATUS.VALUES,
      default: WORKSTATUS.DEFAULT,
    },
    description: String,
  },
  {
    timestamps: true,
  }
);

latestNewsSchema.pre("save", function (next) {
  if (this.isModified("title") || !this.slug) {
    this.slug = slugify(this.title, {
      lower: true,
      strict: true,
    });
  }
  next();
});

// Create models
const TermsAndConditions = mongoose.model(
  "TermsAndConditions",
  TermsAndConditionsSchema
);
const Policies = mongoose.model("Policies", PoliciesSchema);
const FAQs = mongoose.model("FAQs", FAQsSchema);
const ContactUs = mongoose.model("ContactUs", ContactUsSchema);
const LatestNews = mongoose.model("LatestNews", latestNewsSchema);

module.exports = {
  TermsAndConditions,
  Policies,
  FAQs,
  ContactUs,
  LatestNews,
};
