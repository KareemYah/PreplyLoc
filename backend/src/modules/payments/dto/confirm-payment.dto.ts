import { IsEnum, IsString } from 'class-validator';
import { PaymentProvider } from '../payment.entity';

export class ConfirmPaymentDto {
  @IsString()
  bookingId: string;

  @IsEnum(PaymentProvider)
  provider: PaymentProvider;

  @IsString()
  token: string;
}
