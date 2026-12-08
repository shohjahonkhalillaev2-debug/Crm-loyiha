import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Roles } from '../../generated/prisma/enums.js';
import { CreateCourseDto } from './dto/create-course.dto.js';

@Injectable()
export class CoursesService {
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

  async getCoursesByBranch(branchId: number, user: any) {
    await this.checkBranchAccess(branchId, user);

    const data = await this.prisma.course.findMany({
      where: { branch_id: branchId, status: 'active' },
    });

    return { data };
  }

  async createCourse(payload: CreateCourseDto, user: any) {
    await this.checkBranchAccess(payload.branch_id, user);

    const course = await this.prisma.course.create({
      data: {
        branch_id: payload.branch_id,
        name: payload.name,
        duration_lesson: payload.duration_hours,
        duration_month: payload.duration_month,
        price: payload.price,
        description: payload.description,
      },
    });

    return {
      success: true,
      message: 'Course created!',
      data: course,
    };
  }
}
