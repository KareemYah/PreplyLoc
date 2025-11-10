import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumber, IsOptional, IsString, IsUUID, ValidateNested } from 'class-validator';
import { TutorVerificationStatus } from '../tutor.entity';

class AvailabilityInput {
  @IsString()
  start: string;

  @IsString()
  end: string;
}

export class CreateTutorProfileDto {
  @IsUUID()
  userId: string;

  @IsString()
  bio: string;

  @IsArray()
  @IsString({ each: true })
  languages: string[];

  @Type(() => Number)
  @IsNumber()
  hourlyRate: number;

  @IsOptional()
  @IsString()
  introVideoUrl?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  specialties?: string[];

  @IsOptional()
  @IsEnum(TutorVerificationStatus)
  verificationStatus?: TutorVerificationStatus;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => AvailabilityInput)
  availability?: AvailabilityInput[];
}
