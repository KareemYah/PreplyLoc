import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MessagingService } from './messaging.service';
import { SendMessageDto } from './dto/send-message.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('messaging')
@Controller('messaging')
export class MessagingController {
  constructor(private readonly messagingService: MessagingService) {}

  @Get('conversations/:userId')
  list(@Param('userId') userId: string) {
    return this.messagingService.listConversations(userId);
  }

  @Post('send')
  send(@Body() dto: SendMessageDto) {
    return this.messagingService.sendMessage(dto);
  }
}
