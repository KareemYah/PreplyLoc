import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TutorsService } from './tutors.service';
import { TutorsController } from './tutors.controller';
import { TutorProfile } from './tutor.entity';
import { AvailabilitySlot } from './availability.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([TutorProfile, AvailabilitySlot]), UsersModule],
  providers: [TutorsService],
  controllers: [TutorsController],
  exports: [TutorsService],
})
export class TutorsModule {}
