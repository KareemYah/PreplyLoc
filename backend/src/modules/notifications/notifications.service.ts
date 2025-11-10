import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async sendEmail(to: string, template: string, data: Record<string, any>) {
    this.logger.log(`Sending email to ${to} using ${template} with ${JSON.stringify(data)}`);
  }

  async sendSms(phone: string, message: string) {
    this.logger.log(`Sending SMS to ${phone}: ${message}`);
  }

  async sendPush(userId: string, payload: Record<string, any>) {
    this.logger.log(`Sending push to ${userId} with ${JSON.stringify(payload)}`);
  }
}
