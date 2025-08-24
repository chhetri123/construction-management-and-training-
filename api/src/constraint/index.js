const BILLING = {
  STATUS: ["paid", "pending", "failed", "refunded"],
  DEFAULT_STATUS: "pending",
  PAYMENT_MODE: ["cash", "card", "payme"],
  DEFAULT_PAYMENT_MODE: "cash",
};
const COURSE_STATUS = {
  VALUES: ["draft", "upcoming", "active"],
  DEFAULT: "draft",
};
const LANGUAGE = {
  VALUES: ["english", "chinese"],
  DEFAULT: "english",
};
const MARITAL_STATUS = {
  VALUES: ["single", "married"],
  DEFAULT: "single",
};
const GENDER = {
  VALUES: ["male", "female"],
  DEFAULT: "other",
};

const RESIDENTIAL_STATUS = {
  VALUES: ["resident", "non-resident"],
};
const STATUS = {
  VALUES: ["verified", "pending", "rejected"],
  DEFAULT: "pending",
};
const PROVIDER = {
  VALUES: ["google", "facebook", "local"],
  DEFAULT: "local",
};
const ROLE = {
  VALUES: ["student", "tutor", "admin", "worker"],
  DEFAULT: "student",
};

const WORKTYPE = {
  VALUES: ["full-time", "part-time", "contract", "temporary"],
};

const WORKSTATUS = {
  VALUES: ["draft", "upcoming", "active"],
  DEFAULT: "draft",
};

const CONSTRUCTIONTYPE = {
  VALUES: ["current", "potential"],
};

module.exports = {
  WORKTYPE,
  BILLING,
  GENDER,
  COURSE_STATUS,
  LANGUAGE,
  MARITAL_STATUS,
  RESIDENTIAL_STATUS,
  STATUS,
  PROVIDER,
  ROLE,
  WORKSTATUS,
  CONSTRUCTIONTYPE,
};
