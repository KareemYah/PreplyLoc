import { Injectable } from '@nestjs/common';
import { TutorsService } from '../tutors/tutors.service';
import { PaymentsService } from '../payments/payments.service';
import { BookingStatus } from '../bookings/booking.entity';
import { BookingsService } from '../bookings/bookings.service';
import { TutorVerificationStatus } from '../tutors/tutor.entity';

@Injectable()
export class AdminService {
  constructor(
    private readonly tutorsService: TutorsService,
    private readonly paymentsService: PaymentsService,
    private readonly bookingsService: BookingsService,
  ) {}

  listTutors(filters: { status?: string }) {
    return this.tutorsService.list({});
  }

  approveTutor(tutorId: string) {
    return this.tutorsService.updateVerification(tutorId, TutorVerificationStatus.APPROVED);
  }

  async cancelBooking(bookingId: string) {
    await this.bookingsService.updateStatus(bookingId, BookingStatus.CANCELLED);
    await this.paymentsService.refund(bookingId);
  }
}
