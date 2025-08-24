const admin = require("firebase-admin");
const { firebase_service_account } = require("./index");

admin.initializeApp({
  credential: admin.credential.cert(firebase_service_account),
});

module.exports = admin;
