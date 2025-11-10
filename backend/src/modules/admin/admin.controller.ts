import { Controller, Get, Param, Post } from '@nestjs/common';
import { AdminService } from './admin.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('tutors')
  listTutors() {
    return this.adminService.listTutors({});
  }

  @Post('tutors/:id/approve')
  approveTutor(@Param('id') id: string) {
    return this.adminService.approveTutor(id);
  }

  @Post('bookings/:id/cancel')
  cancelBooking(@Param('id') id: string) {
    return this.adminService.cancelBooking(id);
  }
}
