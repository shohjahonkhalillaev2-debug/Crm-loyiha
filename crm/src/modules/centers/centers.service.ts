import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { hash } from 'argon2';
import { CreateCenterDto, updateCenterDTO } from '../dto/create.dto.js';

@Injectable()
export class CentersService {
  constructor(private prisma: PrismaService) {}

  async createService(payload: CreateCenterDto) {
    let user = await this.prisma.centers.findFirst({
      where: { OR: [{ phone: payload.phone }, { name: payload.name }] },
    });
    if (user) {
      throw new ConflictException(
        'Center alredy exists with this phone',
      );
    }

    const hashpassword = await hash(payload.password);

    await this.prisma.centers.create({
      data: {
        name: payload.name,
        phone: payload.phone,
        password: hashpassword,
      },
    });

    return {
      success: true,
      message: 'Center created',
    };
  }

  async GetAllCenters() {
    let data = await this.prisma.centers.findMany({
      omit: {
        password: true,
      },
    });

    return {
      data: data,
    };
  }

  async getOneCenter(id: number) {
    let existCenter = await this.prisma.centers.findFirst({
      where: {
        id: id,
      },
      omit: { password: true },
    });

    if (!existCenter) {
      throw new NotFoundException('Center not found');
    }
    return {
      data: existCenter,
    };
  }

  async updateCenter(id: number, paylod: updateCenterDTO) {
    let existCenter = await this.prisma.centers.findFirst({
      where: { id: id },
    });

    if (!existCenter) {
      throw new NotFoundException('Center does not exist with this id');
    }

    if (paylod.name) {
      let exist = await this.prisma.centers.findFirst({
        where: { name: paylod.name, id: { not: id } },
      });

      if (exist) {
        throw new ConflictException('Center already exist with this name');
      }
    }

    if (paylod.phone) {
      let exist = await this.prisma.centers.findFirst({
        where: { phone: paylod.phone, id: { not: id } },
      });
      if (exist) {
        throw new ConflictException(
          'Center already exist with this number',
        );
      }
    }

    if (paylod.password) {
      paylod.password = await hash(paylod.password);
    }

    let updated = await this.prisma.centers.update({
      where: { id: id },
      data: paylod,
      omit: { password: true },
    });

    return {
      success: true,
      data: updated,
      message: 'Center updated',
    };
  }
}
