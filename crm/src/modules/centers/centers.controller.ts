import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CentersService } from './centers.service.js';
import { CreateCenterDto, updateCenterDTO } from '../dto/create.dto.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RoleGuard } from '../../common/guards/role_guards.js';
import { Roles } from '../../generated/prisma/enums.js';
import { Role } from '../../common/decorators/roles.js';

@ApiTags('Centers')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Role(Roles.superadmin)
@Controller('centers')
export class CentersController {
  constructor(private readonly centerService: CentersService) {}

  @ApiOperation({ summary: 'superadmin' })
  @Get()
  GetAllCenters() {
    return this.centerService.GetAllCenters();
  }

  @ApiOperation({ summary: 'superadmin' })
  @Post()
  createService(@Body() payload: CreateCenterDto) {
    return this.centerService.createService(payload);
  }

  @ApiOperation({ summary: 'superadmin' })
  @Put(':centerId')
  updateCenter(
    @Param('centerId', ParseIntPipe) centerId: number,
    @Body() payload: updateCenterDTO,
  ) {
    return this.centerService.updateCenter(centerId, payload);
  }
}
