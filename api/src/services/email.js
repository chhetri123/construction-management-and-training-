const nodemailer = require("nodemailer");
const fs = require("fs").promises;
const path = require("path");
const Handlebars = require("handlebars");
const { email } = require("../config");

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: email.host,
      port: email.port,
      secure: true,
      auth: {
        user: email.auth.user,
        pass: email.auth.pass,
      },
    });

    this.templates = {};
    this.templateDir = path.join(__dirname, "../templates/email");
    this.from = `"Asia Ventures" <${email.email_from}>`;
  }

  /**
   * Initialize email templates
   */
  async loadTemplates() {
    try {
      const files = await fs.readdir(this.templateDir);
      for (const file of files) {
        if (file.endsWith(".html")) {
          const templateName = path.basename(file, ".html");
          const templateContent = await fs.readFile(
            path.join(this.templateDir, file),
            "utf-8"
          );
          this.templates[templateName] = Handlebars.compile(templateContent);
        }
      }
      console.log("Email templates loaded successfully");
    } catch (error) {
      console.error("Error loading email templates:", error);
      throw error;
    }
  }

  /**
   * Get compiled template with data
   */
  async getCompiledTemplate(templateName, data) {
    if (!this.templates[templateName]) {
      await this.loadTemplates();
    }

    if (!this.templates[templateName]) {
      throw new Error(`Template ${templateName} not found`);
    }

    // Add common template variables
    const templateData = {
      ...data,
      year: new Date().getFullYear(),
    };

    return this.templates[templateName](templateData);
  }

  /**
   * Send welcome email
   */
  async sendWelcomeEmail(to, { name, password, loginUrl }) {
    try {
      const html = await this.getCompiledTemplate("welcome", {
        name,
        password,
        loginUrl,
      });

      const mailOptions = {
        from: this.from,
        to,
        subject: "Welcome to Asia Ventures",
        html,
      };

      const result = await this.transporter.sendMail(mailOptions);
      console.log("Welcome email sent successfully");
      return { status: "success", messageId: result.messageId };
    } catch (error) {
      console.error("Error sending welcome email:", error);
      return { status: "error", error: error.message };
    }
  }

  /**
   * Send password reset email
   */
  async sendResetMail(to, { name, title, otp, expiryTime }) {
    try {
      const html = await this.getCompiledTemplate("reset-password", {
        name,
        title,
        otp,
        expiryTime,
      });

      const mailOptions = {
        from: this.from,
        to,
        subject: title,
        html,
      };

      const result = await this.transporter.sendMail(mailOptions);
      console.log("Password reset email sent successfully");
      return { status: "success", messageId: result.messageId };
    } catch (error) {
      console.error("Error sending password reset email:", error);
      return { status: "error", error: error.message };
    }
  }
  /**
   * Send email verification mail
   */
  async sendVerificationMail(to, { name, title, otp, expiryTime }) {
    try {
      const html = await this.getCompiledTemplate("verify-email", {
        name,
        title,
        otp,
        expiryTime,
      });

      const mailOptions = {
        from: this.from,
        to,
        subject: title,
        html,
      };

      const result = await this.transporter.sendMail(mailOptions);
      console.log("Verification email sent successfully");
      return { status: "success", messageId: result.messageId };
    } catch (error) {
      console.error("Error sending verification email:", error);
      return { status: "error", error: error.message };
    }
  }
  /**
   * Send notification email
   */
  async sendNotificationEmail(
    to,
    { name, title, message, actionUrl, actionText }
  ) {
    try {
      const html = await this.getCompiledTemplate("notification", {
        name,
        title,
        message,
        actionUrl,
        actionText,
      });

      const mailOptions = {
        from: this.from,
        to,
        subject: title,
        html,
      };

      const result = await this.transporter.sendMail(mailOptions);
      console.log("Notification email sent successfully");
      return { status: "success", messageId: result.messageId };
    } catch (error) {
      console.error("Error sending notification email:", error);
      return { status: "error", error: error.message };
    }
  }

  /**
   * Send bulk emails
   */
  async sendBulkEmails(recipients, templateName, templateData) {
    const results = [];
    const batchSize = 10;
    const delayBetweenBatches = 1000;

    for (let i = 0; i < recipients.length; i += batchSize) {
      const batch = recipients.slice(i, i + batchSize);
      const batchPromises = batch.map(async (recipient) => {
        try {
          const html = await this.getCompiledTemplate(templateName, {
            ...templateData,
            name: recipient.name,
          });

          const mailOptions = {
            from: this.from,
            to: recipient.email,
            subject: templateData.subject || "Asia Ventures Notification",
            html,
          };

          const result = await this.transporter.sendMail(mailOptions);
          return {
            status: "success",
            email: recipient.email,
            messageId: result.messageId,
          };
        } catch (error) {
          return {
            status: "error",
            email: recipient.email,
            error: error.message,
          };
        }
      });

      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);

      if (i + batchSize < recipients.length) {
        await new Promise((resolve) =>
          setTimeout(resolve, delayBetweenBatches)
        );
      }
    }

    return results;
  }

  /**
   * Validate email address
   */
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

module.exports = new EmailService();
