import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conversation } from './conversation.entity';
import { Message } from './message.entity';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class MessagingService {
  constructor(
    @InjectRepository(Conversation) private readonly conversationRepo: Repository<Conversation>,
    @InjectRepository(Message) private readonly messageRepo: Repository<Message>,
  ) {}

  listConversations(userId: string) {
    return this.conversationRepo.find({
      where: [{ user: { id: userId } }],
      relations: ['tutor', 'tutor.user', 'messages'],
      order: { createdAt: 'DESC' },
    });
  }

  async sendMessage(dto: SendMessageDto) {
    const conversation = await this.conversationRepo.findOne({
      where: { id: dto.conversationId },
      relations: ['messages'],
    });
    if (!conversation) throw new Error('Conversation not found');
    const message = this.messageRepo.create({
      conversation,
      senderId: dto.senderId,
      content: dto.content,
    });
    return this.messageRepo.save(message);
  }
}
