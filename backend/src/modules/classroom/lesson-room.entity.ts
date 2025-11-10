import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('lesson_rooms')
export class LessonRoom {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  bookingId: string;

  @Column()
  roomName: string;

  @Column()
  accessUrl: string;

  @Column({ type: 'jsonb', nullable: true })
  notes?: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;
}
