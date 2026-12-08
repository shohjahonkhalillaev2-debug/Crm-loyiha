import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '../../common/decorators/roles.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RoleGuard } from '../../common/guards/role_guards.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CreatorsService } from './creators.service.js';
import { CreateCreatorDto } from './dto/create-creator.dto.js';

@ApiTags('Creators')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Role(Roles.superadmin)
@Controller('creators')
export class CreatorsController {
  constructor(private readonly creatorsService: CreatorsService) {}

  @ApiOperation({ summary: 'superadmin' })
  @Get()
  getAllCreators() {
    return this.creatorsService.getAllCreators();
  }

  @ApiOperation({ summary: 'superadmin' })
  @Post(':centerId')
  createCreator(
    @Param('centerId', ParseIntPipe) centerId: number,
    @Body() payload: CreateCreatorDto,
  ) {
    return this.creatorsService.createCreator(centerId, payload);
  }
}
