const mongoose = require("mongoose");
const { GENDER, WORKTYPE, CONSTRUCTIONTYPE } = require("../constraint");

const constructionSchema = new mongoose.Schema(
  {
    full_name: String,
    email: String,
    birth_date: String,
    gender: { type: String, enum: GENDER.VALUES },
    image: String, //photo
    bm_code: String,
    home_number: String,
    emergency_number: String,
    annaual_leave: Number,
    current_address: {
      country: String,
      state: String,
      street: String,
    },
    permanent_address: {
      country: String,
      state: String,
      street: String,
    },
    worker_role: String,
    experience_years: Number,
    language: String,
    skills_certificates: [
      {
        type: String,
      },
    ], //photo
    prefferred_work_type: {
      type: String,
      enum: WORKTYPE.VALUES,
    },
    hongkong_id_number: String,
    passport_number: String,
    construction_work_registration: String, //photo
    citizenship_passport: [String], //photo
    safety_card: String, //photo
    trade_card: String, //photo
    trade_card_expire_date: String,
    trade_card_number: String,
    construction_work_expiry_date: String,
    construction_work_number: String,
    safety_card_expiry_date: String,
    safety_card_number: String,
    type: {
      type: String,
      enum: CONSTRUCTIONTYPE.VALUES,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Construction", constructionSchema);
