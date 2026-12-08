import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '../../common/decorators/roles.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RoleGuard } from '../../common/guards/role_guards.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CreateTeacherDto } from './dto/create-teacher.dto.js';
import { TeachersService } from './teachers.service.js';

@ApiTags('Teachers')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Role(Roles.creator, Roles.admin)
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @ApiOperation({ summary: 'creator, admin' })
  @Get()
  getAllTeachers(@Req() req: any) {
    return this.teachersService.getAllTeachers(req.user);
  }

  @ApiOperation({ summary: 'creator, admin' })
  @Post()
  createTeacher(@Req() req: any, @Body() payload: CreateTeacherDto) {
    return this.teachersService.createTeacher(req.user, payload);
  }
}
