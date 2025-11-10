import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { TutorProfile } from './tutor.entity';

@Entity('availability_slots')
export class AvailabilitySlot {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => TutorProfile, (tutor) => tutor.availability, { onDelete: 'CASCADE' })
  tutor: TutorProfile;

  @Column('timestamptz')
  start: Date;

  @Column('timestamptz')
  end: Date;

  @Column({ default: true })
  isRecurring: boolean;
}
