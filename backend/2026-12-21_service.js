// Type      : Backend Utility
// Date      : 2026-12-21
// ───────────────────────────────────────────────────────
const nodemailer = require('nodemailer');

/**
 * Production-ready email service using Nodemailer with retry logic and HTML templating.
 */
class EmailService {
  /**
   * Initializes the email service with transport configuration and retry defaults.
   * @param {Object} [config] - Nodemailer transport configuration.
   */
  constructor(config = {}) {
    this.transporter = nodemailer.createTransport(config.auth ? config : {
      host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
      port: process.env.SMTP_PORT || 2525,
      auth: {
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASS || ''
      }
    });
    this.maxRetries = 3;
    this.retryDelayMs = 1000;
  }

  /**
   * Internal helper to send mail with a robust retry mechanism for transient failures.
   * @private
   * @param {Object} mailOptions - Nodemailer mail options object.
   * @returns {Promise<Object>} The nodemailer info response.
   */
  async #sendWithRetry(mailOptions) {
    let attempt = 0;
    while (attempt < this.maxRetries) {
      try {
        attempt++;
        return await this.transporter.sendMail(mailOptions);
      } catch (error) {
        if (attempt >= this.maxRetries) {
          throw new Error(`Failed to send email after ${this.maxRetries} attempts. Original: ${error.message}`);
        }
        await new Promise((resolve) => setTimeout(resolve, this.retryDelayMs * attempt));
      }
    }
  }

  /**
   * Sends a welcome email to a newly registered user.
   * @param {string} to - Recipient email address.
   * @param {string} name - User's display name.
   * @returns {Promise<Object>}
   */
  async sendWelcome(to, name) {
    const html = `<div><h1>Welcome, ${name}!</h1><p>We are thrilled to have you on board. Explore your dashboard to get started.</p></div>`;
    return this.#sendWithRetry({ from: process.env.EMAIL_FROM || '"App" <noreply@example.com>', to, subject: 'Welcome to Our Platform!', html });
  }

  /**
   * Sends a password reset email containing a secure token link.
   * @param {string} to - Recipient email address.
   * @param {string} resetToken - The unique password reset token.
   * @returns {Promise<Object>}
   */
  async sendPasswordReset(to, resetToken) {
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
    const html = `<div><h1>Password Reset Request</h1><p>You requested a password reset. Click the link below to proceed:</p><a href="${resetUrl}">Reset Password</a><p>If you did not request this, please ignore this email.</p></div>`;
    return this.#sendWithRetry({ from: process.env.EMAIL_FROM || '"App" <noreply@example.com>', to, subject: 'Password Reset Instructions', html });
  }

  /**
   * Sends a generic notification email to a user.
   * @param {string} to - Recipient email address.
   * @param {string} title - Notification heading.
   * @param {string} message - Notification body content.
   * @returns {Promise<Object>}
   */
  async sendNotification(to, title, message) {
    const html = `<div><h2>${title}</h2><p>${message}</p><hr/><small>This is an automated notification, please do not reply.</small></div>`;
    return this.#sendWithRetry({ from: process.env.EMAIL_FROM || '"App" <noreply@example.com>', to, subject: title, html });
  }
}

module.exports = EmailService;
