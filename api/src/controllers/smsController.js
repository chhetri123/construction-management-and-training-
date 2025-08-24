const whatsappService = require("../services/whatsapp");
const catchAsync = require("../utils/catchAsync");
const { success } = require("../utils/responseHandler");
const ApiError = require("../utils/ApiError");
const messageTemplates = {
  welcome: (name) =>
    `Hello ${name}! 👋 Welcome to Asia Ventures. We're excited to have you on board!`,
  reminder: (name, event) =>
    `Hi ${name}! This is a friendly reminder about your upcoming ${event}.`,
  notification: (name, message) => `Dear ${name}, ${message}`,
  promotion: (name, offer) => `Hey ${name}! 🎉 ${offer}`,
  alert: (name, message) => `⚠️ Important Alert for ${name}: ${message}`,
  custom: (name, message) => message.replace("{name}", name),
};
const formatMessage = (data) => {
  const { name, category, message, event, offer } = data;
  switch (category) {
    case "welcome":
      return messageTemplates.welcome(name);
    case "reminder":
      return messageTemplates.reminder(name, event);
    case "notification":
      return messageTemplates.notification(name, message);
    case "promotion":
      return messageTemplates.promotion(name, offer);
    case "alert":
      return messageTemplates.alert(name, message);
    case "custom":
      return messageTemplates.custom(name, message);
    default:
      throw new ApiError(400, "Invalid message category");
  }
};
const whatsapp = {
  sendSingleMessage: catchAsync(async (req, res) => {
    const messageData = req.body;
    const formattedMessage = formatMessage(messageData);
    const result = await whatsappService.sendSingleMessage(
      messageData.phone,
      formattedMessage
    );
    if (result.status === "error") {
      throw new ApiError(500, result.error);
    }
    success(res, 200, "Message sent successfully", result);
  }),

  sendBulkMessages: catchAsync(async (req, res) => {
    const { recipients, category, message } = req.body;

    if (!recipients || !Array.isArray(recipients) || recipients.length === 0) {
      throw new ApiError(400, "Valid recipients array is required");
    }
    const processedRecipients = recipients.map((recipient) => {
      try {
        const formattedMessage = formatMessage({
          ...recipient,
          category,
          message,
        });

        return {
          phone: recipient.phone,
          message: formattedMessage,
          originalData: recipient,
        };
      } catch (err) {
        return {
          error: err.message,
          originalData: recipient,
        };
      }
    });

    // Filter valid recipients
    const validRecipients = processedRecipients.filter((r) => !r.error);
    const invalidRecipients = processedRecipients.filter((r) => r.error);

    if (validRecipients.length === 0) {
      throw new ApiError(400, "No valid recipients found");
    }

    const results = await whatsappService.sendBulkMessages(
      validRecipients.map((r) => ({
        phone: r.phone,
        message: r.message,
      }))
    );

    const successes = results.filter((r) => r.status === "success");
    const failures = results.filter((r) => r.status === "error");

    success(res, 200, "Bulk messages processed", {
      summary: {
        total: recipients.length,
        successful: successes.length,
        failed: failures.length,
        invalid: invalidRecipients.length,
      },
      results: {
        successful: successes,
        failed: failures,
        invalid: invalidRecipients,
      },
    });
  }),
};

module.exports = {
  whatsapp,
};
