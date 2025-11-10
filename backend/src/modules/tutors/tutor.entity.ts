import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { AvailabilitySlot } from './availability.entity';
import { Review } from '../reviews/review.entity';

export enum TutorVerificationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Entity('tutor_profiles')
export class TutorProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, { eager: true })
  @JoinColumn()
  user: User;

  @Column({ type: 'text' })
  bio: string;

  @Column('varchar', { array: true })
  languages: string[];

  @Column('decimal', { precision: 8, scale: 2 })
  hourlyRate: number;

  @Column({ nullable: true })
  introVideoUrl?: string;

  @Column({ type: 'jsonb', nullable: true })
  specialties?: string[];

  @Column({ type: 'enum', enum: TutorVerificationStatus, default: TutorVerificationStatus.PENDING })
  verificationStatus: TutorVerificationStatus;

  @Column({ type: 'geometry', nullable: true })
  location?: string;

  @Column({ type: 'float', default: 0 })
  averageRating: number;

  @OneToMany(() => AvailabilitySlot, (slot) => slot.tutor, { cascade: true })
  availability: AvailabilitySlot[];

  @OneToMany(() => Review, (review) => review.tutor)
  reviews: Review[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
