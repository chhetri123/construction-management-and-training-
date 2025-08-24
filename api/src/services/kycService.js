const kycSchema = require("../model/KYCschema");

const kyc = async (userData) => {
  const data = new kycSchema(userData);
  const kycData = await data.save();
  return kycData;
};

module.exports = kyc;
