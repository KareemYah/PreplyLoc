import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LessonRoom } from './lesson-room.entity';
import { v4 as uuid } from 'uuid';

@Injectable()
export class ClassroomService {
  constructor(@InjectRepository(LessonRoom) private readonly roomRepository: Repository<LessonRoom>) {}

  async createRoom(bookingId: string) {
    const room = this.roomRepository.create({
      bookingId,
      roomName: `lesson-${uuid()}`,
      accessUrl: `https://daily.co/rooms/${uuid()}`,
    });
    return this.roomRepository.save(room);
  }

  findByBooking(bookingId: string) {
    return this.roomRepository.findOne({ where: { bookingId } });
  }
}
