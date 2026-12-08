import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { hash } from 'argon2';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CreateTeacherDto } from './dto/create-teacher.dto.js';

@Injectable()
export class TeachersService {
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
        throw new ForbiddenException('Siz faqat oz filialingiz bilan ishlang');
      }
    } else {
      throw new ForbiddenException('Sizda bunga ruhsat yoq');
    }

    return branch;
  }

  async getAllTeachers(user: any) {
    if (user.role === Roles.creator) {
      const data = await this.prisma.teacher.findMany({
        where: {
          status: 'active',
          branch: {
            center_id: user.center_id,
          },
        },
        omit: { passwords: true },
        include: {
          branch: {
            select: { id: true, name: true },
          },
        },
      });

      return { data };
    }

    if (user.role === Roles.admin) {
      const data = await this.prisma.teacher.findMany({
        where: {
          status: 'active',
          branch_id: user.branch_id,
        },
        omit: { passwords: true },
        include: {
          branch: {
            select: { id: true, name: true },
          },
        },
      });

      return { data };
    }

    throw new ForbiddenException('Sizda bunga ruhsat yoq');
  }

  async createTeacher(user: any, payload: CreateTeacherDto) {
    await this.checkBranchAccess(payload.branch_id, user);

    const existTeacher = await this.prisma.teacher.findFirst({
      where: {
        branch_id: payload.branch_id,
        phone: payload.phone,
      },
    });

    if (existTeacher) {
      throw new ConflictException('Teacher with this phone already exists');
    }

    const hashedPassword = await hash(payload.password);

    const teacher = await this.prisma.teacher.create({
      data: {
        branch_id: payload.branch_id,
        fullname: payload.fullname,
        phone: payload.phone,
        email: payload.email,
        passwords: hashedPassword,
        birthdate: new Date(payload.birthDate),
        gender: payload.gender,
        photo: payload.photo,
      },
      omit: { passwords: true },
    });

    return {
      success: true,
      message: 'Teacher created!',
      data: teacher,
    };
  }
}
