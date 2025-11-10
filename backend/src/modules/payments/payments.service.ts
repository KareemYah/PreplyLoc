import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentProvider, PaymentStatus } from './payment.entity';
import { Booking } from '../bookings/booking.entity';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(@InjectRepository(Payment) private readonly paymentRepository: Repository<Payment>) {}

  async preparePayment(booking: Booking) {
    const amount = Number((booking.tutor as any)?.hourlyRate ?? 0);
    const payment = this.paymentRepository.create({
      booking,
      provider: PaymentProvider.STRIPE,
      status: PaymentStatus.REQUIRES_ACTION,
      metadata: { amount, currency: 'USD' },
    });
    return this.paymentRepository.save(payment);
  }

  async confirmPayment(dto: ConfirmPaymentDto) {
    const payment = await this.paymentRepository.findOne({
      where: { booking: { id: dto.bookingId } },
      relations: ['booking'],
    });
    if (!payment) throw new Error('Payment not found');
    payment.provider = dto.provider;
    payment.status = PaymentStatus.CAPTURED;
    payment.metadata = { ...payment.metadata, confirmationToken: dto.token };
    return this.paymentRepository.save(payment);
  }

  async refund(bookingId: string) {
    const payment = await this.paymentRepository.findOne({
      where: { booking: { id: bookingId } },
      relations: ['booking'],
    });
    if (!payment) throw new Error('Payment not found');
    payment.status = PaymentStatus.REFUNDED;
    payment.metadata = { ...payment.metadata, refundedAt: new Date().toISOString() };
    return this.paymentRepository.save(payment);
  }
}
