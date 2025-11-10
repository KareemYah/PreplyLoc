import { Controller, Get, Param, Post } from '@nestjs/common';
import { ClassroomService } from './classroom.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('classroom')
@Controller('classroom')
export class ClassroomController {
  constructor(private readonly classroomService: ClassroomService) {}

  @Post(':bookingId')
  create(@Param('bookingId') bookingId: string) {
    return this.classroomService.createRoom(bookingId);
  }

  @Get(':bookingId')
  get(@Param('bookingId') bookingId: string) {
    return this.classroomService.findByBooking(bookingId);
  }
}
