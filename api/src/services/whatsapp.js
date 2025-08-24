const twilio = require("twilio");
const { twilio_credentials } = require("../config/index");

class WhatsAppService {
  constructor() {
    this.accountSid = twilio_credentials.accountSid;
    this.authToken = twilio_credentials.authToken;
    this.fromWhatsAppNumber = twilio_credentials.fromWhatsAppNumber;
    this.client = twilio(this.accountSid, this.authToken);
    this.contentSid = twilio_credentials.contentSid;
  }
  async sendSingleMessage(to, messageText) {
    try {
      const message = await this.client.messages.create({
        from: `whatsapp:${this.fromWhatsAppNumber}`,
        to: `whatsapp:${to}`,
        body: messageText,
      });
      return { status: "success", sid: message.sid, to };
    } catch (error) {
      console.log(error);
      return { status: "error", error: error.message, to };
    }
  }

  async sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async sendBulkMessages(users) {
    const results = [];
    const batchSize = 10;
    const delayBetweenBatches = 1000;
    for (let i = 0; i < users.length; i += batchSize) {
      const batch = users.slice(i, i + batchSize);
      const batchPromises = batch.map((user) =>
        this.sendSingleMessage(user.phone, user.message)
      );

      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);

      if (i + batchSize < users.length) {
        await this.sleep(delayBetweenBatches);
      }
    }

    return results;
  }
}

module.exports = new WhatsAppService();
