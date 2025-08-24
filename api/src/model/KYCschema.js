const mongoose = require("mongoose");
const { RESIDENTIAL_STATUS, STATUS } = require("../constraint");
const kycSchema = new mongoose.Schema(
  {
    legal_name: { type: String },
    birth_date: { type: Date },
    birth_place: { type: String },
    gender: { type: String, enum: ["male", "female"] },
    nationality: { type: String },
    residential_status: {
      type: String,
      enum: RESIDENTIAL_STATUS.VALUES,
      required: true,
    },
    current_address: {
      country: { type: String, required: true },
      state: { type: String, required: true },
      street_address: { type: String, required: true },
      street_name: { type: String },
      room: { type: String },
      flat: { type: String },
      block: { type: String },
      building_name: { type: String },
      district: { type: String },
      territory: { type: String },
    },
    hongkong_id: { type: String },
    passport_number: { type: String },
    permanent_address: {
      country: { type: String, required: true },
      state: { type: String, required: true },
      street_address: { type: String, required: true },
      street_name: { type: String },
      room: { type: String },
      flat: { type: String },
      block: { type: String },
      building_name: { type: String },
      district: { type: String },
      territory: { type: String },
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    passport_doc: { type: String, required: false },
    proof_address_doc: { type: String, required: false },
    passport_profile: { type: String, required: false },
    phone_no: {
      type: String,
    },
    emergency_no: {
      type: String,
    },
    home_no: {
      type: String,
    },
    phone_code: {
      type: String,
    },
    status: {
      type: String,
      enum: STATUS.VALUES,
      default: STATUS.DEFAULT,
    },
    additional_documents: [
      {
        doc_url: { type: String },
        _id: false,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Kyc", kycSchema);
