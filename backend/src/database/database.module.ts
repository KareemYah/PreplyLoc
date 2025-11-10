import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../modules/users/user.entity';
import { TutorProfile } from '../modules/tutors/tutor.entity';
import { AvailabilitySlot } from '../modules/tutors/availability.entity';
import { Booking } from '../modules/bookings/booking.entity';
import { Payment } from '../modules/payments/payment.entity';
import { Message } from '../modules/messaging/message.entity';
import { Conversation } from '../modules/messaging/conversation.entity';
import { Review } from '../modules/reviews/review.entity';
import { LessonRoom } from '../modules/classroom/lesson-room.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      TutorProfile,
      AvailabilitySlot,
      Booking,
      Payment,
      Message,
      Conversation,
      Review,
      LessonRoom,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
