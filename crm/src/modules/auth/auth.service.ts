import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { verify } from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { Roles } from '../../generated/prisma/enums.js';
import { loginDTO } from '../dto/create.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private prism: PrismaService,
    private jwt: JwtService,
  ) {}

  async login(payload: loginDTO) {
    const { password, phone } = payload;

    const exist = await this.prism.staff.findFirst({
      where: { phone, status: 'active' },
    });

    if (!exist || !(await verify(exist.password, password))) {
      throw new UnauthorizedException('wrong password or phone');
    }

    if (exist.branch_id) {
      const branch = await this.prism.branches.findFirst({
        where: { id: exist.branch_id, status: 'active' },
        include: { center: true },
      });
      if (!branch || branch.center.status !== 'active') {
        throw new UnauthorizedException('Your branch or center is inactive');
      }
    }

    const accessToken = this.jwt.sign({
      id: exist.id,
      role: exist.role,
      branch_id: exist.branch_id,
    });

    return {
      success: true,
      message: 'You are logged in',
      accessToken,
    };
  }

  async loginCreator(payload: loginDTO) {
    const { password, phone } = payload;

    const exist = await this.prism.creators.findFirst({
      where: { phone, status: 'active' },
      include: { center: true },
    });

    if (!exist || !(await verify(exist.password, password))) {
      throw new UnauthorizedException('wrong password or phone');
    }

    if (exist.center.status !== 'active') {
      throw new UnauthorizedException('Your center is inactive');
    }

    const accessToken = this.jwt.sign({
      id: exist.id,
      role: Roles.creator,
      center_id: exist.center_id,
    });

    return {
      success: true,
      message: 'Creator logged in',
      accessToken,
    };
  }
}
