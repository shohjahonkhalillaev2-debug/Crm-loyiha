import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import argon from 'argon2';

@Injectable()
export class UserSeeder implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    const existSuperAdmin = await this.prisma.staff.findFirst({
      where: {
        phone: '+998997933027',
      },
    });
    if (existSuperAdmin) {
      return Logger.log('SuperAdmin already exist');
    } else
      await this.prisma.staff.create({
        data: {
          fullname: 'Shohjahon Khalillaev',
          phone: '+998997933027',
          email: 'Shohjahon@gmail.com',
          password: await argon.hash('Shoh123'),
          role: 'superadmin',
          birthday: new Date('2008-10-28'),
          branch_id: null,
        },
      });
    Logger.log('SuperAdmin created');
  }
}
