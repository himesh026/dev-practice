// Type      : Backend Utility
// Date      : 2027-01-02
// ───────────────────────────────────────────────────────
const nodemailer = require('nodemailer');

/**
 * Production-ready email service using Nodemailer with retry logic and HTML templates.
 */
class EmailService {
    /**
     * Initializes the transporter and maximum retry attempts.
     * @param {Object} [transportConfig] - Optional Nodemailer transport configuration.
     */
    constructor(transportConfig) {
        this.transporter = nodemailer.createTransport(transportConfig || {
            host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
            port: Number(process.env.SMTP_PORT) || 2525,
            auth: {
                user: process.env.SMTP_USER || '',
                pass: process.env.SMTP_PASS || ''
            }
        });
        this.maxRetries = 3;
    }

    /**
     * Sends an email with built-in retry mechanism for transient failures.
     * @private
     * @param {Object} mailOptions - Nodemailer mail options object.
     * @param {number} [attempt=1] - Current retry attempt counter.
     * @returns {Promise<Object>} Nodemailer send info.
     */
    async #sendWithRetry(mailOptions, attempt = 1) {
        try {
            return await this.transporter.sendMail(mailOptions);
        } catch (error) {
            if (attempt >= this.maxRetries) {
                throw new Error(`Failed to send email after ${this.maxRetries} attempts: ${error.message}`);
            }
            const delay = Math.pow(2, attempt) * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));
            return this.#sendWithRetry(mailOptions, attempt + 1);
        }
    }

    /**
     * Sends a welcome email to a new user.
     * @param {string} to - Recipient email address.
     * @param {string} name - User's display name.
     * @returns {Promise<Object>} Send result.
     */
    async sendWelcome(to, name) {
        const html = `<h1>Welcome, ${name}!</h1><p>We are thrilled to have you on board.</p>`;
        return this.#sendWithRetry({ from: process.env.FROM_EMAIL || 'no-reply@app.com', to, subject: 'Welcome to Our Platform', html });
    }

    /**
     * Sends a password reset email containing a secure token link.
     * @param {string} to - Recipient email address.
     * @param {string} resetToken - Unique password reset token.
     * @returns {Promise<Object>} Send result.
     */
    async sendPasswordReset(to, resetToken) {
        const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
        const html = `<p>You requested a password reset.</p><p><a href="${resetUrl}">Click here to reset your password</a></p><p>If you didn't request this, ignore this email.</p>`;
        return this.#sendWithRetry({ from: process.env.FROM_EMAIL || 'no-reply@app.com', to, subject: 'Password Reset Request', html });
    }

    /**
     * Sends a generic system notification email.
     * @param {string} to - Recipient email address.
     * @param {string} title - Notification title.
     * @param {string} message - Notification body message.
     * @returns {Promise<Object>} Send result.
     */
    async sendNotification(to, title, message) {
        const html = `<h2>${title}</h2><p>${message}</p><hr><small>Automated system notification.</small>`;
        return this.#sendWithRetry({ from: process.env.FROM_EMAIL || 'no-reply@app.com', to, subject: title, html });
    }
}

module.exports = EmailService;
