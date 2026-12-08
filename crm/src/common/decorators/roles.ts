import { SetMetadata } from '@nestjs/common';
import { Roles } from '../../generated/prisma/enums.js';

export const Role = (...roless: Roles[]) => SetMetadata('roles', roless);
