import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { TutorsModule } from '../tutors/tutors.module';
import { PaymentsModule } from '../payments/payments.module';
import { BookingsModule } from '../bookings/bookings.module';

@Module({
  imports: [TutorsModule, PaymentsModule, BookingsModule],
  providers: [AdminService],
  controllers: [AdminController],
})
export class AdminModule {}
