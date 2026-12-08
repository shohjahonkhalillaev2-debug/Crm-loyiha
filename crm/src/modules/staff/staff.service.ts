import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { hash } from 'argon2';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CreateStaffDto } from './dto/create-staff.dto.js';

@Injectable()
export class StaffService {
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
      throw new ForbiddenException('Sizda bunga ruhsat');
    }

    return branch;
  }

  async getStaffByBranch(branchId: number, user: any) {
    await this.checkBranchAccess(branchId, user);

    const data = await this.prisma.staff.findMany({
      where: { branch_id: branchId, status: 'active' },
      omit: { password: true },
    });

    return { data };
  }

  async createStaff(payload: CreateStaffDto, user: any) {
    if (payload.role === Roles.superadmin || payload.role === Roles.creator) {
      throw new ForbiddenException('Cannot create superadmin');
    }

    if (user.role === Roles.admin && payload.role === Roles.admin) {
      throw new ForbiddenException('Admin boshqa admin yarata olmaydi');
    }

    await this.checkBranchAccess(payload.branch_id, user);

    const existStaff = await this.prisma.staff.findFirst({
      where: { phone: payload.phone },
    });

    if (existStaff) {
      throw new ConflictException('Staff with this phone already exists');
    }

    const hashedPassword = await hash(payload.password);

    const staff = await this.prisma.staff.create({
      data: {
        branch_id: payload.branch_id,
        fullname: payload.fullname,
        role: payload.role,
        phone: payload.phone,
        email: payload.email,
        birthday: new Date(payload.birthDate),
        password: hashedPassword,
        photo: payload.photo,
      },
      omit: { password: true },
    });

    return {
      success: true,
      message: 'Staff created!',
      data: staff,
    };
  }
}
