import { Body, Controller, Post } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('email')
  sendEmail(@Body() body: { to: string; template: string; data: Record<string, any> }) {
    return this.notificationsService.sendEmail(body.to, body.template, body.data);
  }
}
