import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { hash } from 'argon2';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateCreatorDto } from './dto/create-creator.dto.js';

@Injectable()
export class CreatorsService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllCreators() {
    const data = await this.prisma.creators.findMany({
      where: { status: 'active' },
      omit: { password: true },
      include: {
        center: {
          select: { id: true, name: true },
        },
      },
    });

    return { data };
  }

  async createCreator(centerId: number, payload: CreateCreatorDto) {
    const existCenter = await this.prisma.centers.findFirst({
      where: { id: centerId, status: 'active' },
    });

    if (!existCenter) {
      throw new NotFoundException('Center not found with this id');
    }

    const existCreator = await this.prisma.creators.findFirst({
      where: { phone: payload.phone },
    });

    if (existCreator) {
      throw new ConflictException('Creator already exists with this phone');
    }

    const hashedPassword = await hash(payload.password);

    const creator = await this.prisma.creators.create({
      data: {
        center_id: centerId,
        fullname: payload.fullname,
        phone: payload.phone,
        email: payload.email,
        password: hashedPassword,
      },
      omit: { password: true },
    });

    return {
      success: true,
      message: 'Creator created',
      data: creator,
    };
  }
}
