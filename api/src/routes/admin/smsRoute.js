const express = require("express");
const router = express.Router();
const { whatsapp } = require("../../controllers/smsController");

router.post("/whatsapp", whatsapp.sendSingleMessage);
router.post("/whatsapp/send-bulk", whatsapp.sendBulkMessages);

module.exports = router;
