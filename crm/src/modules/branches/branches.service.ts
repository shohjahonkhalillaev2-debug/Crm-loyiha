import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CreateBranchDto } from './dto/create.branches.js'

@Injectable()
export class BranchesService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllBranches(user: any) {
    if (user.role === Roles.creator) {
      const data = await this.prisma.branches.findMany({
        where: {
          center_id: user.center_id,
          status: 'active',
        },
      });
      return { data };
    }

    if (user.role === Roles.admin) {
      const data = await this.prisma.branches.findMany({
        where: {
          id: user.branch_id,
          status: 'active',
        },
      });
      return { data };
    }

    throw new ForbiddenException('Sizda bu uchun ruhsat yoq');
  }

  async createBranch(centerId: number, payload: CreateBranchDto) {
    const existCenter = await this.prisma.centers.findFirst({
      where: { id: centerId, status: 'active' },
    });

    if (!existCenter) {
      throw new NotFoundException('Center not found');
    }

    const existBranch = await this.prisma.branches.findFirst({
      where: {
        OR: [
          { phone: payload.phone },
          { center_id: centerId, name: payload.name },
        ],
      },
    });

    if (existBranch) {
      throw new ConflictException(
        'Branch already exists with this name',
      );
    }

    const branch = await this.prisma.branches.create({
      data: {
        center_id: centerId,
        name: payload.name,
        phone: payload.phone,
        address: payload.address,
      },
    });

    return {
      success: true,
      message: 'Branch created',
      data: branch,
    };
  }
}
