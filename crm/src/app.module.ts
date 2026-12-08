import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module.js';
import { CentersModule } from './modules/centers/centers.module.js';
import { BrachesModule } from './modules/branches/braches.module.js';
import { TeachersModule } from './modules/teachers/teachers.module.js';
import { CoursesModule } from './modules/courses/courses.module.js';
import { RoomsModule } from './modules/rooms/rooms.module.js';
import { StaffModule } from './modules/staff/staff.module.js';
import { CreatorsModule } from './modules/creators/creators.module.js';
import { PrismaModule } from './core/database/prisma.module.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    CentersModule,
    BrachesModule,
    CreatorsModule,
    StaffModule,
    TeachersModule,
    CoursesModule,
    RoomsModule,
  ],
})
export class AppModule {}
