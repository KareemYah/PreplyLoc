import { IsDateString, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  userId: string;

  @IsString()
  tutorId: string;

  @IsDateString()
  start: string;

  @IsDateString()
  end: string;
}
