import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassroomService } from './classroom.service';
import { ClassroomController } from './classroom.controller';
import { LessonRoom } from './lesson-room.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LessonRoom])],
  providers: [ClassroomService],
  controllers: [ClassroomController],
})
export class ClassroomModule {}
