import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CreateRoomDto } from './dto/create-room.dto.js';

@Injectable()
export class RoomsService {
  constructor(private readonly prisma: PrismaService) {}

  private async checkBranchAccess(branchId: number, user: any) {
    const branch = await this.prisma.branches.findFirst({
      where: { id: branchId, status: 'active' },
    });

    if (!branch) {
      throw new NotFoundException('Branch not found with this id');
    }

    if (user.role === Roles.creator) {
      if (!user.center_id || branch.center_id !== user.center_id) {
        throw new ForbiddenException(
          'Siz faqat oz markazingiz filiallari bilan ishlang',
        );
      }
    } else if (user.role === Roles.admin) {
      if (!user.branch_id || branch.id !== user.branch_id) {
        throw new ForbiddenException(
          'Siz faqat oz filialingiz bilan ishlang',
        );
      }
    } else {
      throw new ForbiddenException('Sizda bunga ruhsat yoq');
    }

    return branch;
  }

  async getRoomsByBranch(branchId: number, user: any) {
    await this.checkBranchAccess(branchId, user);

    const data = await this.prisma.rooms.findMany({
      where: { branch_id: branchId, status: 'active' },
    });

    return { data };
  }

  async createRoom(branchId: number, payload: CreateRoomDto, user: any) {
    await this.checkBranchAccess(branchId, user);

    const existRoom = await this.prisma.rooms.findFirst({
      where: { branch_id: branchId, name: payload.name },
    });

    if (existRoom) {
      throw new ConflictException(
        'Room with this name already exists in this branch',
      );
    }

    const room = await this.prisma.rooms.create({
      data: {
        branch_id: branchId,
        name: payload.name,
        capacity: payload.capacity,
      },
    });

    return {
      success: true,
      message: 'Room created!',
      data: room,
    };
  }
}
