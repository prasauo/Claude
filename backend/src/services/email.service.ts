import nodemailer from 'nodemailer';
import { Shipment } from '../types';

class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
      }
    });
  }

  /**
   * Send shipment confirmation email
   */
  async sendShipmentConfirmation(email: string, shipment: Shipment): Promise<void> {
    try {
      const mailOptions = {
        from: `"WildaPost" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Potwierdzenie nadania przesyłki - ${shipment.trackingNumber}`,
        html: this.generateShipmentConfirmationHTML(shipment)
      };

      // TODO: Uncomment when SMTP is configured
      // await this.transporter.sendMail(mailOptions);
      console.log(`📧 Email sent to ${email} (mocked in development)`);
    } catch (error) {
      console.error('Error sending email:', error);
      throw new Error('Nie udało się wysłać emaila');
    }
  }

  /**
   * Send welcome email after registration
   */
  async sendWelcomeEmail(email: string, firstName: string): Promise<void> {
    try {
      const mailOptions = {
        from: `"WildaPost" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'Witamy w WildaPost!',
        html: this.generateWelcomeHTML(firstName)
      };

      // TODO: Uncomment when SMTP is configured
      // await this.transporter.sendMail(mailOptions);
      console.log(`📧 Welcome email sent to ${email} (mocked in development)`);
    } catch (error) {
      console.error('Error sending welcome email:', error);
    }
  }

  /**
   * Send payment confirmation email
   */
  async sendPaymentConfirmation(email: string, shipment: Shipment): Promise<void> {
    try {
      const mailOptions = {
        from: `"WildaPost" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Potwierdzenie płatności - ${shipment.trackingNumber}`,
        html: this.generatePaymentConfirmationHTML(shipment)
      };

      // TODO: Uncomment when SMTP is configured
      // await this.transporter.sendMail(mailOptions);
      console.log(`📧 Payment confirmation sent to ${email} (mocked in development)`);
    } catch (error) {
      console.error('Error sending payment confirmation:', error);
    }
  }

  /**
   * Generate shipment confirmation HTML
   */
  private generateShipmentConfirmationHTML(shipment: Shipment): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9fafb; }
          .button { display: inline-block; padding: 12px 24px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 4px; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>WildaPost</h1>
          </div>
          <div class="content">
            <h2>Dziękujemy za skorzystanie z naszych usług!</h2>
            <p>Twoja przesyłka została pomyślnie utworzona.</p>
            <p><strong>Numer przesyłki:</strong> ${shipment.trackingNumber}</p>
            <p><strong>Kurier:</strong> ${shipment.courierName} - ${shipment.serviceName}</p>
            <p><strong>Nadawca:</strong> ${shipment.sender.name}</p>
            <p><strong>Odbiorca:</strong> ${shipment.recipient.name}</p>
            <p><strong>Koszt:</strong> ${shipment.finalPrice.toFixed(2)} PLN</p>
            ${shipment.labelUrl ? `<p><a href="${shipment.labelUrl}" class="button">Pobierz etykietę</a></p>` : ''}
            <p><a href="${process.env.FRONTEND_URL}/tracking/${shipment.trackingNumber}" class="button">Śledź przesyłkę</a></p>
          </div>
          <div class="footer">
            <p>© 2024 WildaPost. Wszystkie prawa zastrzeżone.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Generate welcome email HTML
   */
  private generateWelcomeHTML(firstName: string): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9fafb; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Witamy w WildaPost!</h1>
          </div>
          <div class="content">
            <h2>Cześć ${firstName}!</h2>
            <p>Dziękujemy za rejestrację w WildaPost - Twoim brokerze kurierskim.</p>
            <p>Teraz możesz korzystać z najlepszych cen wysyłki od wiodących firm kurierskich w Polsce.</p>
            <p>Korzyści z korzystania z WildaPost:</p>
            <ul>
              <li>Najlepsze ceny wysyłki</li>
              <li>Porównanie ofert wielu kurierów</li>
              <li>Łatwe śledzenie przesyłek</li>
              <li>Szybka generacja etykiet</li>
            </ul>
          </div>
          <div class="footer">
            <p>© 2024 WildaPost. Wszystkie prawa zastrzeżone.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Generate payment confirmation HTML
   */
  private generatePaymentConfirmationHTML(shipment: Shipment): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #10b981; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9fafb; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✓ Płatność potwierdzona</h1>
          </div>
          <div class="content">
            <h2>Płatność została zrealizowana pomyślnie!</h2>
            <p><strong>Numer przesyłki:</strong> ${shipment.trackingNumber}</p>
            <p><strong>Kwota:</strong> ${shipment.finalPrice.toFixed(2)} PLN</p>
            <p>Twoja etykieta kurierska jest już gotowa do pobrania.</p>
          </div>
          <div class="footer">
            <p>© 2024 WildaPost. Wszystkie prawa zastrzeżone.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

export default new EmailService();
