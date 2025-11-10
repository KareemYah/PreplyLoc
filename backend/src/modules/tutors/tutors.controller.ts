import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { TutorsService } from './tutors.service';
import { CreateTutorProfileDto } from './dto/create-tutor.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('tutors')
@Controller('tutors')
export class TutorsController {
  constructor(private readonly tutorsService: TutorsService) {}

  @Post()
  create(@Body() dto: CreateTutorProfileDto) {
    return this.tutorsService.createProfile(dto);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.tutorsService.findById(id);
  }

  @Get()
  list(
    @Query('language') language?: string,
    @Query('minRate') minRate?: number,
    @Query('maxRate') maxRate?: number,
  ) {
    return this.tutorsService.list({ language, minRate, maxRate });
  }
}
