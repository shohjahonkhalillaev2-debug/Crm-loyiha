import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from '../../generated/prisma/enums.js';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();

    const ruxsatEtilganRollar = this.reflector.getAllAndOverride<Roles[]>(
      'roles',
      [context.getHandler(), context.getClass()],
    );

    if (!ruxsatEtilganRollar) {
      return true;
    }

    if (!req.user || !ruxsatEtilganRollar.includes(req.user.role)) {
      throw new ForbiddenException('Sizda bu amalni bajarish huquqi yoq');
    }

    return true;
  }
}
