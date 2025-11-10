import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { UsersService } from '../users/users.service';
import { TutorsService } from '../tutors/tutors.service';
import { BookingsService } from '../bookings/bookings.service';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private readonly reviewRepository: Repository<Review>,
    private readonly usersService: UsersService,
    private readonly tutorsService: TutorsService,
    private readonly bookingsService: BookingsService,
  ) {}

  async create(dto: CreateReviewDto) {
    const user = await this.usersService.findById(dto.userId);
    const tutor = await this.tutorsService.findById(dto.tutorId);
    const booking = await this.bookingsService.findById(dto.bookingId);
    if (!user || !tutor || !booking) throw new Error('Invalid review references');
    const review = this.reviewRepository.create({
      user,
      tutor,
      booking,
      rating: dto.rating,
      comment: dto.comment,
    });
    const saved = await this.reviewRepository.save(review);
    const tutorReviews = await this.reviewRepository.find({ where: { tutor: { id: tutor.id } } });
    const avg = tutorReviews.reduce((acc, r) => acc + r.rating, 0) / tutorReviews.length;
    await this.tutorsService.updateAverageRating(tutor.id, avg);
    return saved;
  }
}
