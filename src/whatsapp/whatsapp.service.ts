import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as twilio from 'twilio';

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name);
  private readonly client: twilio.Twilio;
  private readonly from: string;
  private readonly to: string;

  constructor(private readonly config: ConfigService) {
    this.client = twilio.default(
      config.get<string>('TWILIO_ACCOUNT_SID'),
      config.get<string>('TWILIO_AUTH_TOKEN'),
    );
    this.from = config.get<string>(
      'TWILIO_WHATSAPP_FROM',
      'whatsapp:+14155238886',
    );
    this.to = config.get<string>('TWILIO_WHATSAPP_TO', '');
  }

  async sendContactNotification(data: {
    name: string;
    contactNo: string;
    email: string;
    description: string;
  }): Promise<void> {
    const message = `
🔔 *New Portfolio Contact*

👤 *Name:* ${data.name}
📞 *Contact:* ${data.contactNo}
📧 *Email:* ${data.email}
💬 *Message:* ${data.description}
    `.trim();

    try {
      await this.client.messages.create({
        from: this.from,
        to: this.to,
        body: message,
      });
      this.logger.log(`WhatsApp notification sent for contact: ${data.name}`);
    } catch (error) {
      this.logger.error('Failed to send WhatsApp notification', error);
    }
  }
}
