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
import { CreateRoomDto } from './dto/create-room.dto.js';
import { RoomsService } from './rooms.service.js';

@ApiTags('Rooms')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Role(Roles.admin, Roles.creator)
@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @ApiOperation({ summary: 'admin, creator' })
  @Get(':branchId')
  getRoomsByBranch(
    @Param('branchId', ParseIntPipe) branchId: number,
    @Req() req: any,
  ) {
    return this.roomsService.getRoomsByBranch(branchId, req.user);
  }

  @ApiOperation({ summary: 'admin, creator' })
  @Post(':branchId')
  createRoom(
    @Param('branchId', ParseIntPipe) branchId: number,
    @Body() payload: CreateRoomDto,
    @Req() req: any,
  ) {
    return this.roomsService.createRoom(branchId, payload, req.user);
  }
}
