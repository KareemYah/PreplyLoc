import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TutorProfile, TutorVerificationStatus } from './tutor.entity';
import { AvailabilitySlot } from './availability.entity';
import { CreateTutorProfileDto } from './dto/create-tutor.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class TutorsService {
  constructor(
    @InjectRepository(TutorProfile) private readonly tutorRepository: Repository<TutorProfile>,
    @InjectRepository(AvailabilitySlot)
    private readonly availabilityRepository: Repository<AvailabilitySlot>,
    private readonly usersService: UsersService,
  ) {}

  async createProfile(dto: CreateTutorProfileDto) {
    const user = await this.usersService.findById(dto.userId);
    if (!user) throw new Error('User not found');
    const tutor = this.tutorRepository.create({
      user,
      bio: dto.bio,
      languages: dto.languages,
      hourlyRate: dto.hourlyRate,
      introVideoUrl: dto.introVideoUrl,
      specialties: dto.specialties,
      verificationStatus: dto.verificationStatus,
    });
    const saved = await this.tutorRepository.save(tutor);
    if (dto.availability) {
      const slots = dto.availability.map((slot) =>
        this.availabilityRepository.create({
          tutor: saved,
          start: new Date(slot.start),
          end: new Date(slot.end),
        }),
      );
      await this.availabilityRepository.save(slots);
    }
    return this.tutorRepository.findOne({ where: { id: saved.id }, relations: ['availability'] });
  }

  findById(id: string) {
    return this.tutorRepository.findOne({ where: { id }, relations: ['availability', 'reviews'] });
  }

  list(filters: { language?: string; minRate?: number; maxRate?: number }) {
    const qb = this.tutorRepository.createQueryBuilder('tutor').leftJoinAndSelect('tutor.user', 'user');
    if (filters.language) {
      qb.andWhere(':language = ANY(tutor.languages)', { language: filters.language });
    }
    if (filters.minRate) {
      qb.andWhere('tutor.hourlyRate >= :minRate', { minRate: filters.minRate });
    }
    if (filters.maxRate) {
      qb.andWhere('tutor.hourlyRate <= :maxRate', { maxRate: filters.maxRate });
    }
    return qb.getMany();
  }

  async updateAverageRating(tutorId: string, average: number) {
    await this.tutorRepository.update({ id: tutorId }, { averageRating: average });
  }

  async updateVerification(tutorId: string, status: TutorVerificationStatus) {
    await this.tutorRepository.update({ id: tutorId }, { verificationStatus: status });
  }
}
