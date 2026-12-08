import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '../../common/decorators/roles.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RoleGuard } from '../../common/guards/role_guards.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CoursesService } from './courses.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';

@ApiTags('Courses')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Role(Roles.admin, Roles.creator)
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @ApiOperation({ summary: 'admin creator' })
  @Get(':branchId')
  getCoursesByBranch(
    @Param('branchId', ParseIntPipe) branchId: number,
    @Req() req: any,
  ) {
    return this.coursesService.getCoursesByBranch(branchId, req.user);
  }

  @ApiOperation({ summary: 'admin creator' })
  @Post()
  createCourse(@Body() payload: CreateCourseDto, @Req() req: any) {
    return this.coursesService.createCourse(payload, req.user);
  }
}
