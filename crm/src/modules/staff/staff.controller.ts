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
import { CreateStaffDto } from './dto/create-staff.dto.js';
import { StaffService } from './staff.service.js';

@ApiTags('Staff')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Role(Roles.admin, Roles.creator)
@Controller('staff')
export class StaffController {
  constructor(private readonly staffService: StaffService) {}

  @ApiOperation({ summary: 'admin, creator' })
  @Get(':branchId')
  getStaffByBranch(
    @Param('branchId', ParseIntPipe) branchId: number,
    @Req() req: any,
  ) {
    return this.staffService.getStaffByBranch(branchId, req.user);
  }

  @ApiOperation({ summary: 'admin, creator' })
  @Post()
  createStaff(@Body() payload: CreateStaffDto, @Req() req: any) {
    return this.staffService.createStaff(payload, req.user);
  }
}
