import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from './booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UsersService } from '../users/users.service';
import { TutorsService } from '../tutors/tutors.service';
import { PaymentsService } from '../payments/payments.service';
import { v4 as uuid } from 'uuid';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking) private readonly bookingRepository: Repository<Booking>,
    private readonly usersService: UsersService,
    private readonly tutorsService: TutorsService,
    private readonly paymentsService: PaymentsService,
  ) {}

  async create(dto: CreateBookingDto, idempotencyKey?: string) {
    const key = idempotencyKey ?? uuid();
    const existing = await this.bookingRepository.findOne({ where: { idempotencyKey: key } });
    if (existing) {
      return existing;
    }
    const user = await this.usersService.findById(dto.userId);
    const tutor = await this.tutorsService.findById(dto.tutorId);
    if (!user || !tutor) throw new Error('Invalid user or tutor');
    const booking = this.bookingRepository.create({
      idempotencyKey: key,
      user,
      tutor,
      start: new Date(dto.start),
      end: new Date(dto.end),
      status: BookingStatus.PENDING,
      auditTrail: [{ action: 'create', at: new Date().toISOString() }],
    });
    const saved = await this.bookingRepository.save(booking);
    await this.paymentsService.preparePayment(saved);
    return saved;
  }

  findById(id: string) {
    return this.bookingRepository.findOne({ where: { id }, relations: ['user', 'tutor'] });
  }

  async updateStatus(id: string, status: BookingStatus) {
    const booking = await this.findById(id);
    if (!booking) throw new Error('Booking not found');
    booking.status = status;
    booking.auditTrail = [...(booking.auditTrail ?? []), { action: `status:${status}`, at: new Date().toISOString() }];
    return this.bookingRepository.save(booking);
  }
}
